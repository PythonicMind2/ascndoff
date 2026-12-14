import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { primaryNav } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Page not found",
  description: "That page does not exist. Find your way back to ASCND.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden border-b border-(--color-line) py-32">
      <div className="frame-grid" aria-hidden="true" />

      <div className="shell relative flex max-w-2xl flex-col gap-7">
        <Eyebrow>Error 404</Eyebrow>

        <p className="font-[family-name:var(--font-accent)] text-7xl leading-none font-semibold md:text-8xl">
          <span className="grad-text">404</span>
        </p>

        <h1 className="t-h1">This page does not exist</h1>

        <p className="t-lead">
          The link may be out of date, or the address may have a typo in it.
          Everything on the site is one step away from here.
        </p>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>

        <nav aria-label="Site" className="border-t border-(--color-line) pt-8">
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline text-sm">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
