import { NextResponse } from "next/server";
import { contact } from "@/content/site";
import { MIN_ELAPSED_MS, hasErrors, validateEnquiry } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ---------------------------------------------------------------------------
 * Enquiry endpoint.
 *
 * Order of business: rate limit → parse → spam traps → validate → deliver.
 *
 * Delivery is pluggable. With RESEND_API_KEY (or CONTACT_WEBHOOK_URL) set the
 * enquiry is sent; with neither set it is written to the server log and the
 * caller still gets a success response, so the form is never silently broken
 * in an environment that has not been configured yet. See .env.example.
 * ------------------------------------------------------------------------- */

const WINDOW_MS = 60 * 60 * 1000; // one hour
const MAX_PER_WINDOW = 5;

/**
 * In-memory rate limit. Adequate for a single instance; on a multi-instance
 * deployment move this to a shared store (Upstash, Redis) — the call sites
 * below do not change.
 */
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);

  // Keep the map from growing without bound on a long-lived instance.
  if (hits.size > 5000) {
    for (const [existing, times] of hits) {
      if (!times.some((time) => now - time < WINDOW_MS)) hits.delete(existing);
    }
  }

  return false;
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(request: Request) {
  if (rateLimited(clientKey(request))) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "That is a few enquiries in a short time. Please email us directly instead.",
      },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not read that submission." },
      { status: 400 },
    );
  }

  /* --- Spam traps ------------------------------------------------------- */

  // The honeypot is invisible to humans; anything in it is a bot. Answer with
  // a success shape so the sender learns nothing about why it failed.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Humans do not complete this form in under two and a half seconds.
  const elapsed = Number(body.elapsed ?? 0);
  if (Number.isFinite(elapsed) && elapsed > 0 && elapsed < MIN_ELAPSED_MS) {
    return NextResponse.json({ ok: true });
  }

  /* --- Validation ------------------------------------------------------- */

  const { errors, values } = validateEnquiry(body);

  if (hasErrors(errors)) {
    return NextResponse.json(
      {
        ok: false,
        errors,
        message: "Please check the highlighted fields.",
      },
      { status: 422 },
    );
  }

  /* --- Delivery --------------------------------------------------------- */

  const enquiry = {
    receivedAt: new Date().toISOString(),
    name: values.name,
    email: values.email,
    business: values.business || "—",
    service: values.service,
    budget: values.budget || "—",
    message: values.message,
  };

  try {
    await deliver(enquiry);
  } catch (error) {
    console.error("[contact] delivery failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not send that just now. Please try again shortly, or email us directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

type Enquiry = {
  receivedAt: string;
  name: string;
  email: string;
  business: string;
  service: string;
  budget: string;
  message: string;
};

async function deliver(enquiry: Enquiry) {
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? contact.email.value;
  const from = process.env.CONTACT_FROM_EMAIL;
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  let delivered = false;

  if (resendKey && from) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: enquiry.email,
        subject: `New enquiry — ${enquiry.service} — ${enquiry.name}`,
        text: asPlainText(enquiry),
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend responded ${response.status}`);
    }
    delivered = true;
  }

  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    delivered = true;
  }

  if (!delivered) {
    // No provider configured yet. Log it so the enquiry is recoverable from
    // the deployment logs rather than lost.
    console.warn(
      "[contact] No delivery provider configured (set RESEND_API_KEY + " +
        "CONTACT_FROM_EMAIL, or CONTACT_WEBHOOK_URL). Enquiry logged instead:\n" +
        asPlainText(enquiry),
    );
  }
}

function asPlainText(enquiry: Enquiry) {
  return [
    `Received:  ${enquiry.receivedAt}`,
    `Name:      ${enquiry.name}`,
    `Email:     ${enquiry.email}`,
    `Business:  ${enquiry.business}`,
    `Service:   ${enquiry.service}`,
    `Budget:    ${enquiry.budget}`,
    "",
    "Project:",
    enquiry.message,
  ].join("\n");
}
