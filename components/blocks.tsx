import Link from "next/link";
import type { ReactNode } from "react";
import type { Pillar, ProcessStep, Service } from "@/content/services";
import Reveal from "./Reveal";
import { Arrow, ArrowLink, ButtonLink, Eyebrow, SectionHeading, cx } from "./ui";

/* ---------------------------------------------------------------------------
 * Page-level building blocks. Every route is assembled from these, which is
 * what keeps the six service pages structurally identical.
 * ------------------------------------------------------------------------- */

/* --- Inner page hero ------------------------------------------------------ */

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  breadcrumb,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  breadcrumb?: { label: string; href: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-(--color-line) pt-32 pb-16 md:pt-44 md:pb-24">
      <div className="frame-grid" aria-hidden="true" />
      <div className="shell relative">
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-(--color-faint)">
              {breadcrumb.map((crumb, i) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  {i > 0 ? <span aria-hidden="true">/</span> : null}
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-(--color-muted)"
                  >
                    {crumb.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <Reveal className="flex max-w-4xl flex-col gap-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="t-h1">{title}</h1>
          {lead ? <p className="t-lead max-w-2xl">{lead}</p> : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

/* --- Capability pillar ---------------------------------------------------- */

export function PillarCard({
  pillar,
  services,
  delay = 0,
}: {
  pillar: Pillar;
  services: Service[];
  delay?: number;
}) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="panel card-interactive group flex flex-col gap-6 p-7 md:p-8"
      id={pillar.id}
    >
      <div className="flex items-center justify-between">
        <span className="index-num">{pillar.index}</span>
        <span className="h-px w-10 bg-[linear-gradient(90deg,var(--color-cyan),var(--color-purple))]" />
      </div>

      <h3 className="t-h3">{pillar.title}</h3>
      <p className="t-body text-sm">{pillar.summary}</p>

      <ul className="flex flex-col gap-2.5 border-t border-(--color-line) pt-6">
        {pillar.capabilities.map((capability) => (
          <li
            key={capability}
            className="flex items-start gap-2.5 text-sm text-(--color-muted)"
          >
            <span
              className="mt-[0.5em] size-1 shrink-0 rounded-full bg-(--color-cyan)"
              aria-hidden="true"
            />
            {capability}
          </li>
        ))}
      </ul>

      {services.length ? (
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2">
          {services.map((service) => (
            <ArrowLink
              key={service.slug}
              href={`/services/${service.slug}`}
              className="text-sm"
            >
              {service.name}
            </ArrowLink>
          ))}
        </div>
      ) : null}
    </Reveal>
  );
}

/* --- Service card --------------------------------------------------------- */

export function ServiceCard({
  service,
  delay = 0,
}: {
  service: Service;
  delay?: number;
}) {
  return (
    <Reveal as="article" delay={delay} className="h-full">
      <Link
        href={`/services/${service.slug}`}
        className="panel card-interactive group flex h-full flex-col gap-4 p-7"
      >
        <h3 className="t-h3 transition-colors duration-200 group-hover:text-(--color-cyan)">
          {service.name}
        </h3>
        <p className="t-body text-sm">{service.summary}</p>
        <span className="link-underline mt-auto pt-4 text-sm">
          <span>Explore {service.name.toLowerCase()}</span>
          <Arrow />
        </span>
      </Link>
    </Reveal>
  );
}

/* --- Process ------------------------------------------------------------- */

export function ProcessList({
  steps,
  columns = 3,
}: {
  steps: ProcessStep[];
  columns?: 2 | 3 | 5;
}) {
  return (
    <ol
      className={cx(
        "grid gap-px overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-line)",
        columns === 5 && "sm:grid-cols-2 lg:grid-cols-5",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 2 && "sm:grid-cols-2",
      )}
    >
      {steps.map((step, i) => (
        <Reveal
          as="li"
          key={step.index}
          delay={i * 60}
          className="flex flex-col gap-3 bg-(--color-ink) p-6 md:p-7"
        >
          <span className="index-num">{step.index}</span>
          <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
            {step.title}
          </h3>
          <p className="text-sm leading-relaxed text-(--color-muted)">{step.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/* --- FAQ (native disclosure — keyboard accessible with no JS) ------------ */

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-(--color-line) border-y border-(--color-line)">
      {faqs.map((faq) => (
        <details key={faq.q} className="group">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 transition-colors duration-200 hover:text-(--color-cyan)">
            <h3 className="font-[family-name:var(--font-display)] text-base font-semibold md:text-lg">
              {faq.q}
            </h3>
            <span
              className="relative mt-1.5 size-4 shrink-0 text-(--color-faint)"
              aria-hidden="true"
            >
              <span className="absolute top-1/2 left-0 h-px w-4 -translate-y-1/2 bg-current" />
              <span className="absolute top-1/2 left-0 h-px w-4 -translate-y-1/2 rotate-90 bg-current transition-transform duration-300 group-open:rotate-0" />
            </span>
          </summary>
          <p className="t-body max-w-3xl pr-10 pb-7 text-sm">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}

/* --- Closing CTA band ----------------------------------------------------- */

export function CtaBand({
  eyebrow = "Next step",
  title = "Have an idea? Let's build something extraordinary.",
  lead = "Tell us what you are trying to change in the business. We will tell you honestly whether we are the right people to do it, and what it would take.",
  primary = { label: "Start a Project", href: "/contact" },
  secondary,
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden border-t border-(--color-line)">
      <div className="frame-grid" aria-hidden="true" />
      <div className="shell relative section">
        <Reveal className="flex flex-col items-center gap-7 text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="t-h2 max-w-3xl">{title}</h2>
          <p className="t-lead max-w-2xl">{lead}</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
            {secondary ? (
              <ButtonLink href={secondary.href} variant="secondary">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --- Section wrapper ------------------------------------------------------ */

export function Section({
  children,
  className,
  id,
  tight = false,
  bordered = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tight?: boolean;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={cx(
        tight ? "section-tight" : "section",
        bordered && "border-t border-(--color-line)",
        className,
      )}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

export { SectionHeading };
