"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { primaryNav, servicesNav, site } from "@/content/site";
import { Arrow, ArrowRight, cx } from "./ui";

/* ---------------------------------------------------------------------------
 * Site header.
 *
 * Keyboard behaviour:
 *   · the Services trigger is a real <button aria-expanded> and opens on
 *     hover, focus, Enter / Space or ArrowDown
 *   · Escape closes it and returns focus to the trigger
 *   · the mobile drawer traps nothing — it is a full-height panel that moves
 *     focus to itself, closes on Escape, on route change, and on outside click
 * ------------------------------------------------------------------------- */

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const servicesId = useId();
  const drawerId = useId();
  const servicesTrigger = useRef<HTMLButtonElement>(null);
  const servicesWrap = useRef<HTMLLIElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const closeTimer = useRef(0);
  const openedByHover = useRef(false);

  /* The header gains a background once the hero is behind it. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Navigating anywhere closes everything. */
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  /* The page must not scroll behind the open drawer. */
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  /* Escape closes whatever is open. */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesTrigger.current?.focus();
      }
      if (menuOpen) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [servicesOpen, menuOpen]);

  /* A click anywhere outside the services menu closes it. */
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (event: MouseEvent) => {
      if (!servicesWrap.current?.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [servicesOpen]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const openServices = (viaHover = false) => {
    window.clearTimeout(closeTimer.current);
    if (viaHover && !servicesOpen) openedByHover.current = true;
    setServicesOpen(true);
  };

  // A short delay stops the panel from snapping shut as the pointer crosses
  // the gap between the trigger and the panel.
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      openedByHover.current = false;
      setServicesOpen(false);
    }, 140);
  };

  /*
   * Hover and click would otherwise fight: moving the pointer onto the
   * trigger opens the panel, and the click that follows would immediately
   * toggle it shut — which then re-opens on the next pointer move, so the
   * menu flickers. The first click after a hover-open therefore commits the
   * panel instead of closing it; the next one closes it. Keyboard and touch
   * activation never set the flag, so there a click simply toggles.
   */
  const toggleServices = () => {
    if (servicesOpen && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setServicesOpen((open) => !open);
  };

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-100 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || menuOpen
          ? "border-b border-(--color-line) bg-[rgba(5,5,5,0.82)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-20">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label={`${site.name} — home`}
        >
          {/* The supplied lockup, unmodified. */}
          <Image
            src="/brand/ascnd-logo-horizontal.png"
            alt={`${site.name}`}
            width={1591}
            height={573}
            priority
            sizes="(min-width: 768px) 132px, 112px"
            className="h-[26px] w-auto md:h-[30px]"
          />
        </Link>

        {/* ---------------- desktop navigation ---------------- */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li>
              <HeaderLink href="/about" active={isActive("/about")}>
                About
              </HeaderLink>
            </li>

            <li
              ref={servicesWrap}
              className="relative"
              onMouseEnter={() => openServices(true)}
              onMouseLeave={scheduleClose}
            >
              <button
                ref={servicesTrigger}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls={servicesId}
                aria-haspopup="true"
                onClick={toggleServices}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    openServices();
                  }
                }}
                className={cx(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                  isActive("/services")
                    ? "text-(--color-chalk)"
                    : "text-(--color-muted) hover:text-(--color-chalk)",
                )}
              >
                Services
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  aria-hidden="true"
                  className={cx(
                    "transition-transform duration-300",
                    servicesOpen && "rotate-180",
                  )}
                >
                  <path
                    d="M1 1L5 5L9 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <div
                id={servicesId}
                hidden={!servicesOpen}
                className="absolute left-1/2 top-full w-[32rem] -translate-x-1/2 pt-3"
              >
                <div className="panel overflow-hidden p-2">
                  <ul className="grid grid-cols-2 gap-1">
                    {servicesNav.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="block rounded-xl px-3.5 py-3 transition-colors duration-200 hover:bg-(--color-surface-3) focus-visible:bg-(--color-surface-3)"
                        >
                          <span className="block font-[family-name:var(--font-display)] text-sm font-semibold text-(--color-chalk)">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-(--color-faint)">
                            {item.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/services"
                    className="link-underline mx-3.5 my-2.5 inline-flex text-sm"
                  >
                    <span>All services</span>
                    <Arrow />
                  </Link>
                </div>
              </div>
            </li>

            <li>
              <HeaderLink href="/contact" active={isActive("/contact")}>
                Contact
              </HeaderLink>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Start a Project
          </Link>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-(--color-line) text-(--color-chalk) transition-colors duration-200 hover:bg-(--color-surface-2) lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={drawerId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {/* ---------------- mobile drawer ---------------- */}
      <div
        id={drawerId}
        ref={drawer}
        tabIndex={-1}
        hidden={!menuOpen}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-(--color-line) bg-(--color-ink) lg:hidden"
      >
        <nav aria-label="Mobile" className="shell flex flex-col gap-8 py-8">
          <ul className="flex flex-col">
            {primaryNav.map((item) => (
              <li key={item.href} className="border-b border-(--color-line)">
                <Link
                  href={item.href}
                  className="flex items-center justify-between py-4 font-[family-name:var(--font-display)] text-xl font-semibold"
                >
                  {item.label}
                  <ArrowRight className="text-(--color-faint)" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4">
            <span className="t-meta text-(--color-faint)">Services</span>
            <ul className="flex flex-col gap-0.5">
              {servicesNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg py-2.5 text-(--color-muted) transition-colors hover:text-(--color-chalk)"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/contact" className="btn btn-primary w-full">
            Start a Project
          </Link>
        </nav>
      </div>
    </header>
  );
}

function HeaderLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cx(
        "inline-flex rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
        active
          ? "text-(--color-chalk)"
          : "text-(--color-muted) hover:text-(--color-chalk)",
      )}
    >
      {children}
    </Link>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
      <path
        d="M1 1H17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="origin-center transition-transform duration-300"
        style={open ? { transform: "translateY(5px) rotate(45deg)" } : undefined}
      />
      <path
        d="M1 6H17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="transition-opacity duration-200"
        style={open ? { opacity: 0 } : undefined}
      />
      <path
        d="M1 11H17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="origin-center transition-transform duration-300"
        style={open ? { transform: "translateY(-5px) rotate(-45deg)" } : undefined}
      />
    </svg>
  );
}
