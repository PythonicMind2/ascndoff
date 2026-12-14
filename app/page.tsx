import type { Metadata } from "next";
import {
  CtaBand,
  PillarCard,
  ProcessList,
  Section,
  SectionHeading,
  ServiceCard,
} from "@/components/blocks";
import HeroPendulum from "@/components/HeroPendulum";
import Reveal from "@/components/Reveal";
import { ArrowLink } from "@/components/ui";
import { differentiators } from "@/content/about";
import { howWeWork, pillars, services } from "@/content/services";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${site.name} — Technology, software and digital growth`,
  description:
    "ASCND builds digital experiences that move businesses forward: custom software, websites, automation, branding and digital marketing. Built to Elevate.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* ===================== 01 · HERO ===================== */}
      <HeroPendulum />

      {/* ===================== 02 · CAPABILITY PILLARS ===================== */}
      <Section>
        <SectionHeading
          eyebrow="What we do"
          title="Three capabilities, one team"
          lead="Technology, creative and growth are not separate suppliers here. The people who build the product are the people who design it and put it in front of an audience."
          className="mb-14"
        />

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

      {/* ===================== 03 · SERVICES PREVIEW ===================== */}
      <Section bordered>
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Services"
            title="Everything from the first line of code to the last campaign"
            lead="Six services, delivered on their own or as a connected programme of work."
          />
          <ArrowLink href="/services" className="shrink-0">
            All services
          </ArrowLink>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} delay={i * 60} />
          ))}
        </div>
      </Section>

      {/* ===================== 04 · WHY ASCND ===================== */}
      <Section bordered>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            eyebrow="Why ASCND"
            title="A technology partner, not a vendor"
            lead="The difference shows up in the decisions nobody sees: what gets built, what gets left out, and what we tell you when the honest answer is inconvenient."
          />

          <div className="grid gap-px overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-line) sm:grid-cols-2">
            {differentiators.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 70}
                className="flex flex-col gap-3 bg-(--color-ink) p-7"
              >
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-(--color-muted)">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ===================== 05 · HOW WE WORK ===================== */}
      <Section bordered>
        <SectionHeading
          eyebrow="How we work"
          title="Five steps, start to growth"
          lead="The same shape on every engagement, scaled to the size of the project."
          className="mb-14"
        />
        <ProcessList steps={howWeWork} columns={5} />
      </Section>

      {/* ===================== 06 · CLOSING CTA ===================== */}
      <CtaBand secondary={{ label: "Explore our services", href: "/services" }} />
    </>
  );
}
