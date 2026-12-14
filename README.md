# ASCND — agency website

> **Built to Elevate.**

Production build of the ASCND website, implemented against
`_source-assets/ASCND_Website_Development_Brief_for_Claude.pdf`.

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript.

---

## Running it

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL`. Everything
else is optional — see **Contact form** below.

---

## Routes

Eleven launch routes, as specified in the brief:

| Route | |
| --- | --- |
| `/` | Home |
| `/about` | About ASCND |
| `/services` | Services overview |
| `/services/website-development` | ↘ |
| `/services/software-development` | ↘ |
| `/services/automation-ai` | ↘ six service detail pages |
| `/services/branding-ui-ux` | ↘ |
| `/services/digital-marketing` | ↘ |
| `/services/social-media` | ↘ |
| `/contact` | Enquiry form |

Plus a 404, `/sitemap.xml`, `/robots.txt`,
`/manifest.webmanifest`, generated Open Graph images, and `POST /api/contact`.

`/insights` and `/careers` are deliberately absent — the brief defers both
until there is real content.

---

## The hero

The brief's central creative requirement. The laptop is **CSS 3D, not an
image**, and the screen holds a real HTML composition, so the headline and
the hanging tag animate independently of each other and of the scene.

```
components/HeroScene.tsx   markup + the three motions
app/hero.css               geometry, the on-screen composition, responsive rules
```

**Geometry.** `.hero-stage` supplies the perspective (the camera).
`.laptop` carries yaw/pitch/roll. `.deck-rig` is hinged at the bottom edge of
the lid and folded 61° toward the viewer, which is what reads as an open
laptop seen from above.

**The screen is a container query root** (`container-type: inline-size`), so
everything inside it is sized in `cqw` — percentages of the screen's own
width. The composition therefore holds its proportions identically on a 320px
phone and a 2560px display, with no breakpoints and no JavaScript.

**Three independent motions**, each switched off separately when it should be:

| Motion | How | Stops when |
| --- | --- | --- |
| Headline rotation | React state → a fresh key per tick restarts the CSS animation, so the outgoing and incoming messages cross horizontally | Off-screen (IntersectionObserver), tab hidden, or reduced motion |
| Tag pendulum | Two nested CSS animations — the tag lags the line by 0.42s, which is most of what makes it read as a real object | Reduced motion, and below 1024px |
| Camera drift + pointer parallax | CSS keyframes plus a rAF-throttled pointer handler writing two custom properties | Reduced motion, below 1024px, and for non-mouse pointers |

**Mobile is recomposed, not shrunk**, as the brief asks: headline and CTAs
first, a flatter and calmer laptop below, pendulum and parallax off.

---

## Design system

Tokens live in one place, `app/globals.css`, as a Tailwind 4 `@theme` block.
**No component contains a colour value.**

| Token | Value | Use |
| --- | --- | --- |
| `--color-ink` | `#050505` | Page, hero, footer |
| `--color-cyan` | `#00C9E8` | Primary accent, links, UI detail |
| `--color-blue` | `#477BFF` | Gradient transition |
| `--color-purple` | `#7951F5` | Gradient endpoint |
| `--color-gold` | `#D6B779` | Eyebrow labels and status chips only |
| `--color-chalk` | `#F5F5F5` | Text on dark |

Plus a four-step charcoal surface ramp, a two-step text ramp, two hairline
strengths, and the motion curves.

Type: **Space Grotesk** headings, **Inter** body, **Sora** display accents —
self-hosted at build time by `next/font`, so no third-party request and no
layout shift.

**Brand rules observed.** Champagne gold appears only on eyebrow labels and
status chips. There is no glow, neon bloom or outer glow anywhere; depth
comes from hairlines, surface steps and one contained contact shadow under
the laptop. No floating blobs or decorative clutter — the only ambient
graphic is a masked hairline grid at 5% opacity.

### Components

```
components/
  HeroScene.tsx          the 3D laptop
  SiteHeader.tsx         sticky nav, services dropdown, mobile drawer
  SiteFooter.tsx
  blocks.tsx             PageHero · PillarCard · ServiceCard
                         ProcessList · FaqList · CtaBand · Section
  ui.tsx                 ButtonLink · SectionHeading · Eyebrow · ArrowLink · JsonLd
  ContactForm.tsx        validation, submitting, error and success states
  Reveal.tsx             scroll reveal on one shared IntersectionObserver
```

The six service pages are one template reading from `content/services.ts`, so
the structure the brief specifies cannot drift between them.

---

## Content

All copy is in `content/` as typed modules. **See
[`content/README.md`](content/README.md)** — it lists what still needs to be
supplied or verified by ASCND before launch.

In short: contact details are transcribed from the business card and flagged
`verified: false`; the Instagram handle and partial address from the brief
are **not published** because the brief marks them unverified; the founder
bio is a placeholder marked `approved: false`; and all four portfolio entries
show an honest "case study in preparation" state rather than invented
outcomes.

There are no testimonials, client logos, statistics or result claims anywhere
on the site.

---

## Contact form

`POST /api/contact` — order of business: rate limit → parse → spam traps →
validate → deliver.

- **Validation** runs through `lib/validation.ts` on **both** the client and
  the server, so the two cannot drift.
- **Spam traps**: a honeypot field hidden from both sighted users and
  assistive technology, and a minimum time-on-form of 2.5s. Both return a
  success-shaped response, so a bot learns nothing.
- **Rate limit**: five submissions per IP per hour, in memory. On a
  multi-instance deployment, move the `hits` map in `app/api/contact/route.ts`
  to a shared store — the call sites do not change.
- **Delivery is pluggable.** Set `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` to
  send email, and/or `CONTACT_WEBHOOK_URL` to POST the enquiry as JSON. With
  neither set the endpoint still validates and returns success, and writes
  the enquiry to the server log — the form is never silently broken in an
  unconfigured environment, and nothing is lost.

Service pages deep-link to `/contact?service=…`, which pre-selects the
dropdown. Unrecognised values are ignored rather than trusted.

---

## SEO

- Unique `<title>` and meta description on every route, via `lib/seo.ts`.
- Canonical URLs, Open Graph and Twitter cards.
- Open Graph images **generated at build time** from the real brand assets
  (`lib/og.tsx`) — site-wide, plus one per service page.
- JSON-LD: `Organization`, `WebSite`, `Service`, `FAQPage`, `BreadcrumbList`.
  Unverified contact details are omitted from structured data until their
  `verified` flag is set; no `aggregateRating` or `review` is emitted
  anywhere, because there is no verified proof to support one.
- `sitemap.xml` and `robots.txt` generated from the same content modules the
  pages render from.
- One `<h1>` per page, with a logical heading order beneath it.

---

## Accessibility

- Skip link as the first tab stop.
- Semantic landmarks; every nav has an `aria-label`.
- Services dropdown is a real `<button aria-expanded aria-controls>` —
  opens on hover, click, focus, `Enter`/`Space` or `ArrowDown`; `Escape`
  closes it and returns focus to the trigger.
- Mobile drawer locks body scroll, moves focus to itself, closes on `Escape`,
  on outside click and on route change.
- Form: labels bound to inputs, `aria-invalid` and `aria-describedby` on
  errors, focus moved to the first invalid field, and focus moved to the
  confirmation (`role="status"`) on success.
- FAQs are native `<details>` — keyboard accessible with no JavaScript.
- One consistent `:focus-visible` ring sitewide.
- `prefers-reduced-motion` handled globally in `app/globals.css` *and*
  explicitly in `HeroScene.tsx`, which stops the headline interval rather
  than merely hiding the animation.
- Decorative elements (keycaps, screen nav, tag) are `aria-hidden`; the live
  hero message is announced once via a single polite live region.

Verified with 21 scripted browser checks covering the drawer, the dropdown,
focus management, the form's validation and success paths, and reduced-motion
behaviour.

---

## Performance

- Zero runtime animation dependencies — all motion is CSS transforms and
  opacity. Framer Motion was not needed and is not installed.
- One shared `IntersectionObserver` for every scroll reveal; each element is
  unobserved once revealed.
- The hero's headline interval is torn down when the scene scrolls off screen
  or the tab is hidden.
- Pointer parallax is rAF-throttled and writes two custom properties rather
  than triggering React renders.
- Fonts self-hosted with `display: swap`; images served as AVIF/WebP by
  `next/image`; brand assets cached immutably for a year.
- Nineteen of the twenty-one routes are statically prerendered.

---

## Deployment

Built for Vercel, per the brief. Set `NEXT_PUBLIC_SITE_URL` to the production
domain so canonical URLs, the sitemap and Open Graph tags are absolute.
After launch, add the property to Google Search Console and submit
`/sitemap.xml`.

For analytics, set `NEXT_PUBLIC_GA_ID` and add the GA4 script — left out of
the build deliberately, since the brief asks for privacy requirements to be
considered and that decision (consent banner or not) is ASCND's to make.

---

## Repository layout

```
app/              routes, API, metadata, globals.css + hero.css
components/       reusable components
content/          all copy and data  ← start here to edit the site
lib/              seo · structuredData · validation · og
public/brand/     logo assets derived from the supplied artwork
_source-assets/   the brief, the reference video, the original logos,
                  and the script that generates public/brand
```
