/* ---------------------------------------------------------------------------
 * ASCND — site-wide configuration.
 *
 * Everything an editor is likely to change lives in content/. Components read
 * from here and never hard-code copy.
 *
 * ⚠ CONTACT DETAILS — see content/README.md.
 *   The email, phone and domain below are transcribed from the business card
 *   referenced in the brief and are marked `verified: false`. The brief
 *   explicitly flags the Instagram handle (@reallygreatsite) and the partial
 *   address ("Misri Gunj, H…") as unverified placeholders, so neither is
 *   published anywhere on this site. Set `verified: true` once confirmed.
 * ------------------------------------------------------------------------- */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://ascndai.com";

export const site = {
  name: "ASCND",
  legalName: "ASCND",
  tagline: "Built to Elevate.",
  descriptor: "Built to Elevate.",
  positioning:
    "A technology and digital solutions agency combining software development, web experiences, creative services and digital marketing.",
  shortDescription:
    "ASCND is a technology and digital solutions agency building software, websites, brand systems and digital growth for founders and growing businesses.",
  disciplines: ["Technology", "Software", "Creative", "Digital Growth"],
  founder: {
    name: "Abdul Razzaq",
    role: "Founder, ASCND",
  },
} as const;

/** Each entry carries its own verification flag so nothing unconfirmed ships. */
export const contact = {
  email: {
    value: "info.ascndai@gmail.com",
    href: "mailto:info.ascndai@gmail.com",
    verified: true,
  },
  phone: {
    value: "+91 83095 95385",
    href: "tel:+918309595385",
    verified: false,
  },
  /** WhatsApp stays off until the number is confirmed — the brief is explicit. */
  whatsapp: { value: null, href: null, verified: false },
  domain: { value: "ascndai.com", verified: false },
  /** Unverified in the brief. Add the real URLs here and they appear sitewide. */
  social: [] as { label: string; href: string }[],
  /** Unverified in the brief ("Misri Gunj, H…") — intentionally not published. */
  address: null as string | null,
  responseTime: "Enquiries are answered personally, usually within one business day.",
} as const;

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export const servicesNav: NavLink[] = [
  {
    label: "Website Development",
    href: "/services/website-development",
    description: "Business websites, landing pages and e-commerce.",
  },
  {
    label: "Software Development",
    href: "/services/software-development",
    description: "Custom platforms, dashboards and web applications.",
  },
  {
    label: "Automation & AI",
    href: "/services/automation-ai",
    description: "Workflow automation and practical AI integrations.",
  },
  {
    label: "Branding & UI/UX",
    href: "/services/branding-ui-ux",
    description: "Identity, visual systems and product design.",
  },
  {
    label: "Digital Marketing",
    href: "/services/digital-marketing",
    description: "Strategy, SEO and paid campaigns.",
  },
  {
    label: "Social Media",
    href: "/services/social-media",
    description: "Platform strategy, content and management.",
  },
];

export const primaryNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: servicesNav,
  },
  {
    title: "Company",
    links: [
      { label: "About ASCND", href: "/about" },
      { label: "All services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/** The five hero messages from the brief, in order. */
export const heroMessages: { text: string; accent?: boolean; intent: string }[] = [
  { text: "Need a website that works harder?", intent: "Website development" },
  { text: "Ready to build your next big idea?", intent: "Software and product development" },
  { text: "Need your workflows to run smarter?", intent: "Automation and AI" },
  { text: "Ready to make your brand stand out?", intent: "Branding and UI/UX" },
  { text: "Let's help your business ascend.", accent: true, intent: "Digital growth" },
];
