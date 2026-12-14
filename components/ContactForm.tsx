"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  MIN_ELAPSED_MS,
  budgetRanges,
  serviceInterests,
  validateEnquiry,
  hasErrors,
  type FieldErrors,
} from "@/lib/validation";
import { ArrowRight } from "./ui";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm({
  defaultService,
}: {
  defaultService?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const mountedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const ids = useId();

  const fieldId = (name: string) => `${ids}-${name}`;
  const errorId = (name: string) => `${ids}-${name}-error`;

  // Move focus to the confirmation so the outcome is announced and reachable.
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    setFormError(null);

    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      business: String(data.get("business") ?? ""),
      service: String(data.get("service") ?? ""),
      budget: String(data.get("budget") ?? ""),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
      elapsed: Date.now() - mountedAt.current,
    };

    // The same rules run cleanly before hitting Netlify Forms.
    const { errors: clientErrors, values } = validateEnquiry(payload);
    setErrors(clientErrors);

    if (hasErrors(clientErrors)) {
      const first = Object.keys(clientErrors)[0];
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
      return;
    }

    // Silent success on spam traps so automated fillers don't burn form quota.
    if (
      payload.website.trim() !== "" ||
      (Number.isFinite(payload.elapsed) &&
        payload.elapsed > 0 &&
        payload.elapsed < MIN_ELAPSED_MS)
    ) {
      setStatus("success");
      formRef.current?.reset();
      setErrors({});
      return;
    }

    setStatus("submitting");

    try {
      const encoded = new URLSearchParams({
        "form-name": "contact",
        name: values.name,
        email: values.email,
        business: values.business,
        service: values.service,
        budget: values.budget,
        message: values.message,
        website: values.website,
      }).toString();

      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded,
      });

      if (!response.ok) {
        setFormError(
          "Something went wrong sending that. Please try again, or email us directly.",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      formRef.current?.reset();
      setErrors({});
    } catch {
      setFormError(
        "We could not reach the server. Check your connection and try again, or email us directly.",
      );
      setStatus("error");
    }
  }

  /* --- Success state ---------------------------------------------------- */

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="panel flex flex-col items-start gap-5 p-8 md:p-10"
      >
        <span
          className="flex size-11 items-center justify-center rounded-full border border-(--color-line-strong)"
          aria-hidden="true"
        >
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
            <path
              d="M1.5 7.5L6.5 12.5L16.5 1.5"
              stroke="var(--color-cyan)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <h2 className="t-h3">Thank you — your enquiry is in.</h2>

        <p className="t-body max-w-md text-sm">
          We have received the details and will come back to you personally,
          usually within one business day. If it is urgent, the phone number in
          the footer is the fastest route.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              mountedAt.current = Date.now();
              setTouched(false);
              setStatus("idle");
            }}
          >
            Send another enquiry
          </button>
          <Link href="/services" className="btn btn-ghost btn-sm">
            Explore services
            <ArrowRight />
          </Link>
        </div>
      </div>
    );
  }

  /* --- Form ------------------------------------------------------------- */

  const submitting = status === "submitting";
  const invalid = (name: keyof FieldErrors) => touched && Boolean(errors[name]);

  return (
    <form
      ref={formRef}
      name="contact"
      method="POST"
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6"
    >
      <input type="hidden" name="form-name" value="contact" />
      {formError ? (
        <div
          role="alert"
          className="rounded-xl border border-[#ff6b6b]/40 bg-[#ff6b6b]/8 px-4 py-3.5 text-sm text-[#ffb4b4]"
        >
          {formError}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Your name"
          name="name"
          id={fieldId("name")}
          errorId={errorId("name")}
          error={invalid("name") ? errors.name : undefined}
          required
          autoComplete="name"
          placeholder="Jane Doe"
        />
        <Field
          label="Email"
          name="email"
          type="email"
          id={fieldId("email")}
          errorId={errorId("email")}
          error={invalid("email") ? errors.email : undefined}
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
        />
      </div>

      <Field
        label="Business or organisation"
        name="business"
        id={fieldId("business")}
        errorId={errorId("business")}
        error={invalid("business") ? errors.business : undefined}
        optional
        autoComplete="organization"
        placeholder="Company name"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor={fieldId("service")}>
            What can we help with? <Req />
          </label>
          <select
            id={fieldId("service")}
            name="service"
            className="field"
            required
            defaultValue={defaultService ?? ""}
            aria-invalid={invalid("service") || undefined}
            aria-describedby={invalid("service") ? errorId("service") : undefined}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {serviceInterests.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {invalid("service") ? (
            <span className="field-error" id={errorId("service")}>
              {errors.service}
            </span>
          ) : null}
        </div>

        <div>
          <label className="field-label" htmlFor={fieldId("budget")}>
            Indicative budget{" "}
            <span className="text-(--color-faint)">(optional)</span>
          </label>
          <select
            id={fieldId("budget")}
            name="budget"
            className="field"
            defaultValue="Prefer not to say"
          >
            {budgetRanges.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor={fieldId("message")}>
          About the project <Req />
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          className="field"
          rows={6}
          required
          minLength={20}
          maxLength={4000}
          placeholder="What are you trying to build or change? What is the deadline, and is there a budget you are working to?"
          aria-invalid={invalid("message") || undefined}
          aria-describedby={invalid("message") ? errorId("message") : undefined}
        />
        {invalid("message") ? (
          <span className="field-error" id={errorId("message")}>
            {errors.message}
          </span>
        ) : null}
      </div>

      {/*
        Honeypot. Hidden from sighted users and from assistive technology,
        and skipped in the tab order, so only an automated filler reaches it.
      */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={fieldId("website")}>Leave this field empty</label>
        <input
          id={fieldId("website")}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? (
            <>
              <Spinner />
              Sending…
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight />
            </>
          )}
        </button>

        <p className="text-xs leading-relaxed text-(--color-faint)">
          We use your details only to answer this enquiry. No newsletter, no
          third-party sharing.
        </p>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------------- */

function Req() {
  return (
    <span className="text-(--color-cyan)" aria-hidden="true">
      *
    </span>
  );
}

function Spinner() {
  return (
    <span
      className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
  );
}

function Field({
  label,
  name,
  id,
  errorId,
  error,
  required,
  optional,
  type = "text",
  ...rest
}: {
  label: string;
  name: string;
  id: string;
  errorId: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  type?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="field-label" htmlFor={id}>
        {label}{" "}
        {required ? <Req /> : null}
        {optional ? <span className="text-(--color-faint)">(optional)</span> : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        className="field"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error ? (
        <span className="field-error" id={errorId}>
          {error}
        </span>
      ) : null}
    </div>
  );
}
