import Image from "next/image";
import Link from "next/link";
import { contact, footerNav, site } from "@/content/site";
import { Arrow } from "./ui";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-(--color-line) bg-(--color-ink)">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          {/* --- brand --- */}
          <div className="flex flex-col gap-6">
            <Link href="/" aria-label={`${site.name} — home`} className="inline-flex">
              {/* The horizontal lockup rather than the full one: at footer
                  size the "built to elevate" line is below legibility, and
                  the brand line below carries that job instead. */}
              <Image
                src="/brand/ascnd-logo-horizontal.png"
                alt={site.name}
                width={1591}
                height={573}
                sizes="170px"
                className="h-10 w-auto"
              />
            </Link>

            <p className="t-body max-w-sm text-sm">{site.positioning}</p>

            <p className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.14em] text-(--color-gold)">
              {site.tagline}
            </p>
          </div>

          {/* --- link columns --- */}
          <div className="grid gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="t-meta mb-5 text-(--color-faint)">{group.title}</h2>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-(--color-muted) transition-colors duration-200 hover:text-(--color-chalk)"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h2 className="t-meta mb-5 text-(--color-faint)">Contact</h2>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href={contact.email.href}
                    className="text-sm text-(--color-muted) transition-colors duration-200 hover:text-(--color-chalk)"
                  >
                    {contact.email.value}
                  </a>
                </li>
                <li>
                  <a
                    href={contact.phone.href}
                    className="text-sm text-(--color-muted) transition-colors duration-200 hover:text-(--color-chalk)"
                  >
                    {contact.phone.value}
                  </a>
                </li>
                {contact.social.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-(--color-muted) transition-colors duration-200 hover:text-(--color-chalk)"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="pt-1">
                  <Link href="/contact" className="link-underline text-sm">
                    <span>Start a project</span>
                    <Arrow />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-(--color-line) pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-(--color-faint)">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-(--color-faint)">
            {site.disciplines.join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
