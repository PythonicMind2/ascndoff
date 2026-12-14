import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* ---------------------------------------------------------------------------
 * Shared primitives. Every one of these composes the tokens and component
 * classes defined in app/globals.css — none of them carries a colour value.
 * ------------------------------------------------------------------------- */

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/* --- Arrow ---------------------------------------------------------------- */

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      className={cx("arrow", className)}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 11L11 3M11 3H4.5M11 3V9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      className={cx("arrow", className)}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 8H13M13 8L9 4M13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* --- Buttons -------------------------------------------------------------- */

type ButtonVariant = "primary" | "secondary" | "ghost";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "sm";
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">) {
  const classes = cx(
    "btn",
    `btn-${variant}`,
    size === "sm" && "btn-sm",
    className,
  );

  // External links and protocol links bypass the router.
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

/* --- Eyebrow -------------------------------------------------------------- */

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={cx("eyebrow", className)}>{children}</span>;
}

/* --- Section heading ------------------------------------------------------ */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  as: Tag = "h2",
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cx(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Tag className={Tag === "h1" ? "t-h1" : "t-h2"}>{title}</Tag>
      {lead ? (
        <p className={cx("t-lead", align === "center" ? "max-w-2xl" : "max-w-xl")}>
          {lead}
        </p>
      ) : null}
      {children}
    </div>
  );
}

/* --- Inline arrow link ---------------------------------------------------- */

export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cx("link-underline", className)}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

/* --- Hairline rule -------------------------------------------------------- */

export function GradientRule({ className }: { className?: string }) {
  return <div className={cx("grad-rule", className)} aria-hidden="true" />;
}

/* --- JSON-LD -------------------------------------------------------------- */

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // The payload is built in lib/structuredData.ts from typed, local data —
      // never from user input — and JSON.stringify escapes it for the DOM.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
