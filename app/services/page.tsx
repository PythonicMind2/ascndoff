import type { Metadata } from "next";
import {
  CtaBand,
  PageHero,
  PillarCard,
  ProcessList,
  Section,
  SectionHeading,
  ServiceCard,
} from "@/components/blocks";
import Reveal from "@/components/Reveal";
import { JsonLd } from "@/components/ui";
import { howWeWork, pillars, services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structuredData";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Three connected capabilities: technology and development, creative and branding, and digital growth. Six services across websites, software, automation, design and marketing.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Three connected capabilities, six ways to start"
        lead="Technology, creative and growth belong together. A website that nobody can find is as useless as a campaign pointing at a site that does not convert, so we build and run both."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      {/* --- Pillars --- */}
      <Section>
        {/* The cards below are h3s; this keeps the heading order unbroken
            without adding a title the layout does not need. */}
        <h2 className="sr-only">Our three capabilities</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <PillarCard
              key={pillar.id}
              pillar={pillar}
              delay={i * 90}
              services={services.filter((service) =>
                pillar.serviceSlugs.includes(service.slug),
              )}
            />
          ))}
        </div>
      </Section>

      {/* --- All six services --- */}
      <Section bordered>
        <SectionHeading
          eyebrow="Service detail"
          title="What each service actually includes"
          lead="Every service page sets out the problem it solves, the concrete deliverables, the process and the questions buyers usually ask."
          className="mb-14"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} delay={i * 60} />
          ))}
        </div>
      </Section>

      {/* --- Outcomes --- */}
      <Section bordered>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="Outcomes"
            title="What you should expect to end up with"
            lead="Not deliverables for their own sake, but the things that change for the business once the work ships."
          />

          <ul className="grid gap-px overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-line) sm:grid-cols-2">
            {services.map((service, i) => (
              <Reveal
                as="li"
                key={service.slug}
                delay={i * 60}
                className="flex flex-col gap-2.5 bg-(--color-ink) p-7"
              >
                <span className="t-meta text-(--color-faint)">{service.name}</span>
                <p className="text-sm leading-relaxed text-(--color-chalk)">
                  {service.outcome}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* --- Process --- */}
      <Section bordered>
        <SectionHeading
          eyebrow="How we work"
          title="The same five steps on every engagement"
          lead="Scaled to the size of the project, but never skipped. Discovery is what keeps an estimate honest."
          className="mb-14"
        />
        <ProcessList steps={howWeWork} columns={5} />
      </Section>

      <CtaBand
        eyebrow="Start here"
        title="Not sure which service you need?"
        lead="Describe the problem rather than the solution. We will tell you which of these, if any, is the right place to start."
        secondary={{ label: "About ASCND", href: "/about" }}
      />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
    </>
  );
}
