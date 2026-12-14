# Content — what still needs to come from ASCND

Every piece of copy on the site lives in this folder. Components read from
here and never hard-code text, so everything below can be changed without
touching a component.

| File | What it holds |
| --- | --- |
| `site.ts` | Brand name, tagline, positioning, navigation, contact details, hero messages |
| `services.ts` | The three pillars, all six service detail pages, the five-step process |
| `about.ts` | Story, mission, vision, values, approach, founder |

---

## ⚠ Blocking before launch

The brief says to ask for missing assets and unverified details rather than
invent them. These are the open items. Nothing here stops the site running —
it is all live and working today — but each should be settled before the
domain goes public.

### 1. Contact details — `site.ts`

Transcribed from the business-card reference in the brief and currently
marked `verified: false`:

- **Email** — `info.ascndai@gmail.com` (`verified: true`)
- **Phone** — `+91 83095 95385`
- **Domain** — `ascndai.com`

They are published on the site and are clickable (`mailto:` / `tel:`).
Confirm each is correct, then set `verified: true`. That flag also controls
whether the detail is emitted in the `Organization` structured data — until
it is set, search engines are not told anything unconfirmed.

**Not published, deliberately.** The brief flags both of these as unverified
placeholders, so neither appears anywhere on the site:

- Instagram `@reallygreatsite` — a Canva template default, almost certainly
  not ASCND's real handle. Add the real social URLs to `contact.social` and
  they appear in the footer and the contact page automatically.
- Address `"Misri Gunj, H…"` — truncated on the card. Put the full address in
  `contact.address` if you want it shown.

**WhatsApp** is switched off (`contact.whatsapp.value === null`). The brief is
explicit: add it only after confirming the number. Fill it in and the contact
page renders the link.

### 2. Founder biography — `about.ts`

`founder.approved` is `false`. While it is false the About page shows one
short, factual sentence. Replace `founder.bio` with ASCND's own approved text
and set `approved: true` to show the full version. The role currently reads
"Founder" — confirm or change it.

### 3. Portfolio — `projects.ts`

All four projects have `caseStudy: null`, so each case-study page shows an
honest "in preparation" state rather than invented challenge/solution/results
copy. To publish a real case study, fill in the `caseStudy` object:

```ts
caseStudy: {
  overview:  "…",
  challenge: "…",
  solution:  "…",
  outcomes:  ["…"],   // only measured, verifiable results
}
```

The page then renders the full study with no code change.

Also still needed per project:

- **Permission to publish**, especially for Quality Concepts (a client project).
- **`url`** — the live site, if there is a public one.
- **`technologies`** — currently empty for all four; only list what was
  actually used.
- **`status`** — confirm each label is right. `Muawin` is marked
  `in-progress` because the brief says its client/product status is unsettled.
- **Real screenshots or mockups.** Covers are currently abstract graphic
  motifs, not mock interfaces — showing a fabricated UI for a real client's
  product would be exactly the invented proof the brief rules out.

### 4. Proof

There are no testimonials, client logos, statistics or outcome claims
anywhere on the site, and none should be added without written approval from
the client in question. The homepage carries a short section saying so
explicitly. Remove it only when there is real, approved proof to put in its
place.

### 5. Logo source files

The site runs on PNGs derived from the supplied artwork (see
`public/brand/README.md`). **SVG originals would be better** — sharper at
every size and a fraction of the weight. If ASCND has the vector files, drop
them into `public/brand/` and swap the `src` in `SiteHeader.tsx`,
`SiteFooter.tsx` and `HeroScene.tsx`.

---

## Editing notes

- **Adding a service** — add an entry to `services` in `services.ts` and list
  its slug under a pillar's `serviceSlugs`. The route, the navigation entry,
  the sitemap, the Open Graph image and the structured data all follow
  automatically.
- **Adding a project** — add an entry to `projects` in `projects.ts`. Pick a
  `cover.variant` (`grid`, `orbit`, `stack`, `wave`) and two brand token
  colours. The route and sitemap entry follow automatically.
- **Hero messages** — `heroMessages` in `site.ts`. Set `accent: true` on a
  message to render it in the brand gradient. Keep them short: they are set
  very large on the laptop screen.
- **Budget ranges and service options** on the contact form live in
  `lib/validation.ts`, because the server validates against the same list.
