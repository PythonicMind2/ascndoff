import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero, Section } from "@/components/blocks";
import ContactFormWrapper from "@/components/ContactFormWrapper";
import Reveal from "@/components/Reveal";
import { Eyebrow, JsonLd } from "@/components/ui";
import { contact, site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structuredData";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Start a project with ASCND. Tell us what you are trying to build or change, and we will come back with an honest view of scope, timeline and fit.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something extraordinary"
        lead="Tell us what you are trying to change in the business, not the solution you think you need. The more context you give, the more useful our first reply will be."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          {/* --- Form --- */}
          <Reveal>
            <h2 className="sr-only">Enquiry form</h2>
            {/* useSearchParams needs a Suspense boundary during prerender. */}
            <Suspense fallback={<FormSkeleton />}>
              <ContactFormWrapper />
            </Suspense>
          </Reveal>

          {/* --- Direct channels --- */}
          <Reveal delay={120} as="aside" className="flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <Eyebrow>Direct</Eyebrow>
              <h2 className="t-h3">Prefer to skip the form?</h2>
              <ul className="flex flex-col gap-4">
                <li className="flex flex-col gap-1">
                  <span className="t-meta text-(--color-faint)">Email</span>
                  <a
                    href={contact.email.href}
                    className="link-underline w-fit text-base"
                  >
                    {contact.email.value}
                  </a>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="t-meta text-(--color-faint)">Phone</span>
                  <a
                    href={contact.phone.href}
                    className="link-underline w-fit text-base"
                  >
                    {contact.phone.value}
                  </a>
                </li>
                {contact.whatsapp.href ? (
                  <li className="flex flex-col gap-1">
                    <span className="t-meta text-(--color-faint)">WhatsApp</span>
                    <a
                      href={contact.whatsapp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline w-fit text-base"
                    >
                      {contact.whatsapp.value}
                    </a>
                  </li>
                ) : null}
              </ul>
              <p className="text-sm leading-relaxed text-(--color-faint)">
                {contact.responseTime}
              </p>
            </div>

            {contact.social.length ? (
              <div className="flex flex-col gap-4 border-t border-(--color-line) pt-8">
                <span className="t-meta text-(--color-faint)">Elsewhere</span>
                <ul className="flex flex-col gap-2">
                  {contact.social.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline text-sm"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="flex flex-col gap-4 border-t border-(--color-line) pt-8">
              <span className="t-meta text-(--color-faint)">What happens next</span>
              <ol className="flex flex-col gap-4">
                {[
                  "We read the enquiry properly and reply with questions or a time to talk.",
                  "A short discovery call to understand the business, the deadline and the budget.",
                  "A written scope with what is included, what it costs and when it lands.",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <span className="index-num mt-px shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-(--color-muted)">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="border-t border-(--color-line) pt-8 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.14em] text-(--color-gold)">
              {site.tagline}
            </p>
          </Reveal>
        </div>
      </Section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
    </>
  );
}

function FormSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-[4.5rem] rounded-xl bg-(--color-surface-2)" />
      ))}
      <div className="h-32 rounded-xl bg-(--color-surface-2)" />
    </div>
  );
}
