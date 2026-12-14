import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, ProcessList, Section, SectionHeading } from "@/components/blocks";
import Reveal from "@/components/Reveal";
import { ArrowLink, Eyebrow, GradientRule, JsonLd } from "@/components/ui";
import {
  approach,
  differentiators,
  founder,
  mission,
  story,
  values,
  vision,
} from "@/content/about";
import { howWeWork, pillars } from "@/content/services";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structuredData";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "ASCND is a technology and digital solutions agency. Learn about our story, mission, values, approach and founder, and what makes working with us different.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ASCND"
        title={
          <>
            Built to{" "}
            <span className="grad-text">Elevate.</span>
          </>
        }
        lead={site.positioning}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      {/* ---------- Story ---------- */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <Eyebrow>{story.eyebrow}</Eyebrow>
            <h2 className="t-h2">{story.heading}</h2>
          </div>

          <div className="flex flex-col gap-6">
            {story.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 70}>
                <p className="t-lead text-base md:text-lg">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- Mission & vision ---------- */}
      <Section bordered tight>
        <div className="grid gap-5 md:grid-cols-2">
          {[mission, vision].map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 90}
              className="panel flex flex-col gap-5 p-8 md:p-10"
            >
              <GradientRule className="w-12" />
              <h2 className="t-h3">{item.title}</h2>
              <p className="t-body">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- Values ---------- */}
      <Section bordered>
        <SectionHeading
          eyebrow="Values"
          title="Four things we will not trade away"
          lead="Written down because they are only worth something when they cost us a deal."
          className="mb-14"
        />

        <div className="grid gap-px overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-line) sm:grid-cols-2">
          {values.map((value, i) => (
            <Reveal
              key={value.index}
              delay={i * 70}
              className="flex flex-col gap-3 bg-(--color-ink) p-7 md:p-9"
            >
              <span className="index-num">{value.index}</span>
              <h3 className="t-h3 text-xl">{value.title}</h3>
              <p className="text-sm leading-relaxed text-(--color-muted)">
                {value.body}
              </p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- What makes us different ---------- */}
      <Section bordered>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="The difference"
            title="What makes ASCND different"
            lead="Not a claim about talent. A description of how the work is actually organised."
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

      {/* ---------- Approach ---------- */}
      <Section bordered>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="Approach" title={approach.heading} />
          <div className="flex flex-col gap-6">
            {approach.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 70}>
                <p className="t-body">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <ProcessList steps={howWeWork} columns={5} />
        </div>
      </Section>

      {/* ---------- Capabilities recap ---------- */}
      <Section bordered tight>
        <div className="grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal
              key={pillar.id}
              delay={i * 80}
              className="flex flex-col gap-3 border-t border-(--color-line-strong) pt-6"
            >
              <span className="index-num">{pillar.index}</span>
              <h3 className="t-h3 text-xl">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-(--color-muted)">
                {pillar.summary}
              </p>
              <ArrowLink href="/services" className="mt-2 text-sm">
                See services
              </ArrowLink>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- Founder ---------- */}
      <Section bordered>
        <Reveal className="panel grid gap-10 p-8 md:grid-cols-[auto_1fr] md:items-start md:p-12">
          <div className="flex items-start">
            <div className="relative aspect-[4/5] w-44 overflow-hidden rounded-2xl border border-(--color-line) bg-[radial-gradient(85%_85%_at_50%_25%,var(--color-surface-3),var(--color-surface-1))] md:w-56">
              <Image
                src={founder.image}
                alt={`${founder.name}, ${founder.role}`}
                width={824}
                height={1024}
                sizes="(min-width: 768px) 224px, 176px"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <Eyebrow>Who you will work with</Eyebrow>
            <div>
              <h2 className="t-h2 text-3xl">{founder.name}</h2>
              <p className="t-meta mt-2 text-(--color-faint)">{founder.role}</p>
            </div>

            <div className="flex max-w-2xl flex-col gap-4">
              {founder.bio.map((paragraph, i) => (
                <p key={i} className="t-body">
                  {paragraph}
                </p>
              ))}
            </div>

            {founder.philosophy ? (
              <div className="mt-1 border-l-2 border-(--color-cyan) pl-4">
                <p className="text-sm text-(--color-muted)">
                  {founder.philosophy.lead}
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-(--color-chalk)">
                  {founder.philosophy.quote}
                </p>
              </div>
            ) : null}

            <ArrowLink href="/contact" className="mt-2">
              Talk to us directly
            </ArrowLink>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        eyebrow="Work with us"
        title="Tell us what you are trying to build"
        lead="A short conversation is usually enough to tell whether there is a project here and what it would realistically take."
        secondary={{ label: "See our services", href: "/services" }}
      />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </>
  );
}
