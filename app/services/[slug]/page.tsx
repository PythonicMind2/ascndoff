import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CtaBand,
  FaqList,
  PageHero,
  ProcessList,
  Section,
  SectionHeading,
} from "@/components/blocks";
import Reveal from "@/components/Reveal";
import { Arrow, ButtonLink, Eyebrow, JsonLd } from "@/components/ui";
import { pillars, serviceBySlug, services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
} from "@/lib/structuredData";

/* Six static routes, rendered at build time. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const pillar = pillars.find((item) => item.id === service.pillar);
  const relatedServices = service.related
    .map(serviceBySlug)
    .filter((item) => item !== undefined);

  return (
    <>
      {/* ---------- Hero: service name, outcome, enquiry CTA ---------- */}
      <PageHero
        eyebrow={pillar?.title ?? "Services"}
        title={service.title}
        lead={service.outcome}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name, href: `/services/${service.slug}` },
        ]}
      >
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/contact?service=${encodeURIComponent(service.name)}`}>
            Enquire about {service.name.toLowerCase()}
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            All services
          </ButtonLink>
        </div>
      </PageHero>

      {/* ---------- Client problem ---------- */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHeading
            eyebrow="The problem"
            title={service.problem.heading}
            lead={service.problem.body}
          />

          <Reveal className="panel flex flex-col gap-5 p-7 md:p-9">
            <h3 className="t-meta text-(--color-faint)">
              This is usually the moment to call
            </h3>
            <ul className="flex flex-col gap-4">
              {service.problem.signals.map((signal) => (
                <li key={signal} className="flex items-start gap-3.5">
                  <span
                    className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-[linear-gradient(120deg,var(--color-cyan),var(--color-purple))]"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-(--color-muted)">
                    {signal}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* ---------- What ASCND delivers ---------- */}
      <Section bordered>
        <SectionHeading
          eyebrow="What we deliver"
          title="Concrete scope, not a list of adjectives"
          lead="Everything below is something you receive, use or own at the end of the engagement."
          className="mb-14"
        />

        <div className="grid gap-px overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-line) sm:grid-cols-2 lg:grid-cols-3">
          {service.deliverables.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 55}
              className="flex flex-col gap-3 bg-(--color-ink) p-7 md:p-8"
            >
              <span className="index-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-(--color-muted)">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- Process ---------- */}
      <Section bordered>
        <SectionHeading
          eyebrow="Process"
          title={`How a ${service.name.toLowerCase()} engagement runs`}
          lead="Discovery, planning, execution, review and launch, with a point at the end of each stage where you decide whether to carry on."
          className="mb-14"
        />
        <ProcessList steps={service.process} columns={3} />
      </Section>

      {/* ---------- FAQs ---------- */}
      <Section bordered>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <SectionHeading
            eyebrow="Questions"
            title="The things buyers actually ask"
            lead="If yours is not here, ask it directly. We will answer it properly before you commit to anything."
          />
          <div>
            <FaqList faqs={service.faqs} />
          </div>
        </div>
      </Section>

      {/* ---------- Related services ---------- */}
      <Section bordered tight>
        <div className="flex flex-col gap-7">
          <Eyebrow>Also relevant</Eyebrow>
          <div className="grid gap-5 sm:grid-cols-3">
            {relatedServices.map((item, i) => (
              <Reveal key={item.slug} delay={i * 60} className="h-full">
                <Link
                  href={`/services/${item.slug}`}
                  className="panel card-interactive group flex h-full flex-col gap-3 p-6"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold transition-colors group-hover:text-(--color-cyan)">
                    {item.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-(--color-muted)">
                    {item.summary}
                  </p>
                  <span className="link-underline mt-auto pt-3 text-sm">
                    <span>Read more</span>
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- Closing CTA ---------- */}
      <CtaBand
        eyebrow="Next step"
        title={`Ready to talk about ${service.name.toLowerCase()}?`}
        lead="Tell us what you are trying to change. We will come back with an honest view of scope, timeline and whether we are the right fit."
        primary={{
          label: "Start a Project",
          href: `/contact?service=${encodeURIComponent(service.name)}`,
        }}
        secondary={{ label: "All services", href: "/services" }}
      />

      <JsonLd
        data={[
          serviceSchema(service),
          faqSchema(service.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
        ]}
      />
    </>
  );
}
