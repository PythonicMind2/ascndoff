/* ---------------------------------------------------------------------------
 * ASCND — service architecture.
 *
 * Three pillars, six detail routes. Every detail page is rendered from one
 * shared template, so the structure the brief specifies (hero -> client
 * problem -> what we deliver -> process -> FAQs -> CTA) is
 * guaranteed to be identical across all six.
 *
 * Nothing here claims a result, a client or a statistic.
 * ------------------------------------------------------------------------- */

export type Pillar = {
  id: string;
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
  href: string;
  serviceSlugs: string[];
};

export const pillars: Pillar[] = [
  {
    id: "technology",
    index: "01",
    title: "Technology & Development",
    summary:
      "The engineering side of ASCND: the websites, platforms, internal tools and automations a business actually runs on.",
    capabilities: [
      "Website development and e-commerce",
      "Custom software development",
      "Web applications, dashboards and portals",
      "Business process automation",
      "AI integrations and practical AI solutions",
    ],
    href: "/services#technology",
    serviceSlugs: ["website-development", "software-development", "automation-ai"],
  },
  {
    id: "creative",
    index: "02",
    title: "Creative & Branding",
    summary:
      "How the business looks, sounds and feels: identity, interface and the design decisions that make a product easy to use.",
    capabilities: [
      "Brand identity and visual direction",
      "Logo and graphic design",
      "UI/UX design for websites and applications",
      "Digital creatives and campaign assets",
      "Website design and digital experiences",
    ],
    href: "/services#creative",
    serviceSlugs: ["branding-ui-ux"],
  },
  {
    id: "growth",
    index: "03",
    title: "Digital Growth",
    summary:
      "Getting the work in front of the right people through search, social, content and paid campaigns, measured against real business goals.",
    capabilities: [
      "Digital marketing strategy",
      "Social media management",
      "Content planning and creative direction",
      "SEO and online visibility",
      "Paid advertising and campaign optimization",
    ],
    href: "/services#growth",
    serviceSlugs: ["digital-marketing", "social-media"],
  },
];

export type ProcessStep = {
  index: string;
  title: string;
  body: string;
};

export type Service = {
  slug: string;
  pillar: string;
  /** Short label used in navigation and cards. */
  name: string;
  /** Page H1. */
  title: string;
  /** The outcome, stated plainly. Used in the detail hero and in meta. */
  outcome: string;
  /** One-line summary for cards and the services index. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  /** The business need this service answers. */
  problem: {
    heading: string;
    body: string;
    signals: string[];
  };
  deliverables: { title: string; body: string }[];
  process: ProcessStep[];
  faqs: { q: string; a: string }[];
  /** Services cross-linked at the foot of the page. */
  related: string[];
};

const discovery: ProcessStep = {
  index: "01",
  title: "Discovery",
  body: "A working session to understand the business, the people who use what we build, the constraints and the deadline. We write down what success means before anything is designed.",
};

export const services: Service[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "website-development",
    pillar: "technology",
    name: "Website Development",
    title: "Websites that do a job, not just sit there",
    outcome:
      "A fast, responsive website that explains your business clearly and turns visitors into enquiries.",
    summary:
      "Business websites, landing pages and e-commerce, designed around what you need a visitor to do next.",
    metaTitle: "Website Development",
    metaDescription:
      "ASCND builds fast, responsive business websites, landing pages and e-commerce stores built for clarity, speed and enquiries.",
    problem: {
      heading: "A website that looks fine and does nothing",
      body: "Most business websites are a brochure nobody asked for. They load slowly, read like a list of adjectives, and leave the visitor with no obvious next step. The cost is quiet: enquiries that never arrive, and no way to tell why.",
      signals: [
        "Visitors arrive and leave without contacting you",
        "The site is slow, or breaks on a phone",
        "You cannot update a page without calling a developer",
        "Nothing on the site is measured, so nothing can be improved",
      ],
    },
    deliverables: [
      {
        title: "Business websites",
        body: "Multi-page sites with a clear information architecture, written and structured so a visitor understands what you do inside ten seconds.",
      },
      {
        title: "Landing pages",
        body: "Single-purpose pages built around one action, suitable for a campaign, a launch or a specific service.",
      },
      {
        title: "E-commerce",
        body: "Product catalogues, cart and checkout, payment and shipping integration, and an admin view your team can actually run day to day.",
      },
      {
        title: "Responsive build",
        body: "One layout system that holds up from a small phone to a large desktop, tested at real breakpoints, not assumed.",
      },
      {
        title: "CMS and integrations",
        body: "Where it earns its place: a content model your team can edit, plus connections to the CRM, booking, payment or analytics tools you already use.",
      },
      {
        title: "Performance and SEO foundation",
        body: "Optimised images, sensible loading, semantic markup, unique metadata per page, sitemap and robots: the groundwork search engines need.",
      },
    ],
    process: [
      discovery,
      {
        index: "02",
        title: "Structure and content",
        body: "Sitemap, page outlines and the message of each page agreed before design starts. Copy and design are worked out together, not one after the other.",
      },
      {
        index: "03",
        title: "Design",
        body: "Key pages designed first (home, a service page, the contact route), then a component set that covers the rest consistently.",
      },
      {
        index: "04",
        title: "Build",
        body: "Front-end build with reusable components, responsive behaviour and accessibility handled as we go. You get a staging link from the first week.",
      },
      {
        index: "05",
        title: "Review and launch",
        body: "Cross-device and cross-browser checks, forms tested end to end, metadata and analytics verified, then deployment and a handover walkthrough.",
      },
      {
        index: "06",
        title: "Support",
        body: "A defined support window after launch for fixes and small changes, and an agreed route for ongoing work if you want one.",
      },
    ],
    faqs: [
      {
        q: "How long does a website take?",
        a: "It depends on the page count and how ready the content is. A focused marketing site is typically a few weeks; a larger site with e-commerce or custom integrations takes longer. You will get a specific timeline in the proposal, with the content deadlines that keep it on track.",
      },
      {
        q: "Do I need to supply the copy and images?",
        a: "Not necessarily. If you have them, we will shape them. If you do not, we can write the structure and page copy with you during discovery, which is usually faster than waiting for a draft that never arrives.",
      },
      {
        q: "Will I be able to update it myself?",
        a: "Yes, where that is useful. We will agree up front which parts of the site need to be editable and set up a CMS accordingly. Making everything editable adds cost and complexity for very little benefit, so we are deliberate about it.",
      },
      {
        q: "What about hosting?",
        a: "We usually deploy to Vercel or a comparable platform, which keeps the site fast and the deployment process simple. You own the accounts and the code.",
      },
      {
        q: "Can you rebuild an existing site?",
        a: "Yes. We will look at what is already working (rankings, content, integrations) and keep it. A rebuild should not reset your search visibility, so redirects and URL structure are planned before anything is switched over.",
      },
    ],
    related: ["branding-ui-ux", "digital-marketing", "software-development"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "software-development",
    pillar: "technology",
    name: "Software Development",
    title: "Custom software for the way you actually work",
    outcome:
      "A platform, dashboard or internal tool built around your process instead of forcing your process into someone else's product.",
    summary:
      "Custom platforms, web applications, dashboards and portals, scoped properly and delivered in working increments.",
    metaTitle: "Software Development",
    metaDescription:
      "ASCND designs and builds custom software: web applications, dashboards, portals and internal tools, scoped and delivered in working increments.",
    problem: {
      heading: "The spreadsheet that became a system",
      body: "Most businesses outgrow their tools quietly. A spreadsheet becomes the system of record. Three products do half a job each and nobody trusts the numbers. The work still gets done, but it costs hours a week and the knowledge lives in one person's head.",
      signals: [
        "Critical processes run on spreadsheets and manual re-entry",
        "Off-the-shelf software nearly fits, but not quite",
        "Your team cannot see the state of the business without asking someone",
        "An idea for a product exists but there is no technical route to a first version",
      ],
    },
    deliverables: [
      {
        title: "Web applications",
        body: "Multi-user applications with authentication, roles and permissions, built to be maintained rather than rewritten in a year.",
      },
      {
        title: "Dashboards and reporting",
        body: "One place where the numbers that matter are visible and consistent, pulled from the systems that already hold them.",
      },
      {
        title: "Customer and partner portals",
        body: "A secure area where your clients can see their own data, submit requests and track status without an email thread.",
      },
      {
        title: "Internal and workflow tools",
        body: "The unglamorous software that removes repeat work: intake forms, approval flows, job tracking, scheduling, document generation.",
      },
      {
        title: "Integrations",
        body: "Connecting the tools you already pay for (CRM, accounting, payments, messaging) so data moves without a human copying it.",
      },
      {
        title: "Technical documentation and handover",
        body: "Architecture notes, environment setup and deployment steps, so another developer can pick the project up. You own the repository.",
      },
    ],
    process: [
      discovery,
      {
        index: "02",
        title: "Scope and architecture",
        body: "The feature set is split into what the first working version genuinely needs and what can wait. You get a written scope, a data model and a stack recommendation with the reasoning behind it.",
      },
      {
        index: "03",
        title: "Design",
        body: "User flows and interface design for the screens that carry the work. Usability comes before decoration because this is software people will use every day.",
      },
      {
        index: "04",
        title: "Build in increments",
        body: "Development in short cycles with something reviewable at the end of each. You see progress continuously rather than at the end.",
      },
      {
        index: "05",
        title: "Testing and review",
        body: "Functional testing, edge cases, permissions and failure states. We test what happens when things go wrong, not only the happy path.",
      },
      {
        index: "06",
        title: "Launch and iterate",
        body: "Deployment, onboarding for your team, and a planned follow-up period for the changes that only become obvious once people use it.",
      },
    ],
    faqs: [
      {
        q: "How do you scope a project when the requirements are not fixed yet?",
        a: "We start with a paid discovery phase that produces a scope, a data model and an estimate. It is a small, bounded piece of work, and you own the output whether or not you continue with us. Estimating a project properly is cheaper than estimating it badly.",
      },
      {
        q: "What technologies do you use?",
        a: "Typically a modern JavaScript or TypeScript stack with a relational database, deployed to a managed platform. We choose per project and explain the trade-offs. We will not pick something exotic that leaves you unable to hire for it.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The repository, the infrastructure accounts and the data are yours from day one.",
      },
      {
        q: "Can you work with our existing development team?",
        a: "Yes. We can take a defined module, pair with your team, or provide design and front-end work alongside in-house back-end development.",
      },
      {
        q: "What happens after launch?",
        a: "We agree a support arrangement before launch rather than after. That can be a fixed window of included fixes, a retainer for ongoing development, or a clean handover with documentation if you are taking it in-house.",
      },
    ],
    related: ["automation-ai", "website-development", "branding-ui-ux"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "automation-ai",
    pillar: "technology",
    name: "Automation & AI",
    title: "Automate the work nobody should be doing by hand",
    outcome:
      "Repetitive processes handled by software, and AI applied where it genuinely helps, with a clear scope and a human in the loop.",
    summary:
      "Workflow automation and practical AI integrations: fewer manual steps, fewer transcription errors, faster turnaround.",
    metaTitle: "Automation & AI",
    metaDescription:
      "ASCND builds business process automation and practical AI integrations: document handling, data entry, routing and internal tools with a clear scope.",
    problem: {
      heading: "Hours a week spent moving data between windows",
      body: "Automation is rarely about replacing people. It is about the forty minutes a day somebody spends copying an order into a second system, chasing an approval, or re-typing a PDF. That work is invisible on a P&L and expensive in practice, and it is exactly the work software is good at.",
      signals: [
        "The same information is typed into more than one system",
        "Approvals and handoffs stall because nobody is notified",
        "Reports are assembled by hand every week or month",
        "You want to use AI but have not found a use case that survives contact with reality",
      ],
    },
    deliverables: [
      {
        title: "Process automation",
        body: "Mapping a workflow end to end, then automating the steps that are rule-based: routing, notifications, data sync, scheduled jobs, record creation.",
      },
      {
        title: "Document and data handling",
        body: "Extracting structured data from forms, invoices and PDFs, validating it, and writing it into the system that needs it, with a review step where accuracy matters.",
      },
      {
        title: "AI-assisted features",
        body: "Drafting, summarising, classifying and search over your own content, built into tools your team already uses. Scoped to tasks where a wrong answer is visible and correctable.",
      },
      {
        title: "Internal assistants",
        body: "Question-answering over your own documents and data, with sources cited so answers can be checked rather than trusted blindly.",
      },
      {
        title: "System integrations",
        body: "Reliable connections between the platforms holding your data, including error handling and retries, the parts that decide whether an automation survives month two.",
      },
      {
        title: "Monitoring and guardrails",
        body: "Logging, failure alerts and defined limits, so you know when something did not run instead of discovering it a week later.",
      },
    ],
    process: [
      {
        index: "01",
        title: "Map the process",
        body: "We walk through the workflow with the people who actually do it, step by step, and count the time each step costs. Automating a bad process just makes it fail faster.",
      },
      {
        index: "02",
        title: "Pick the candidates",
        body: "Not every step should be automated. We identify where the time is, where the rules are stable, and where a human must stay in the loop, then prioritise by payback.",
      },
      {
        index: "03",
        title: "Prototype",
        body: "A narrow working version against real data, so the value is demonstrated before the full build is committed to.",
      },
      {
        index: "04",
        title: "Build and integrate",
        body: "Production implementation with error handling, logging and the permissions your systems require.",
      },
      {
        index: "05",
        title: "Review with the team",
        body: "The people whose work changes get walked through it and get a route to flag what is wrong. Adoption decides whether automation sticks.",
      },
      {
        index: "06",
        title: "Monitor and refine",
        body: "Watching real runs, fixing the edge cases that only production surfaces, and extending scope once the first process is stable.",
      },
    ],
    faqs: [
      {
        q: "Is AI the right tool for my problem?",
        a: "Often it is not, and we will say so. Rule-based automation is cheaper, more predictable and easier to debug. AI earns its place where the input is unstructured (free text, documents, images) or where the rules genuinely cannot be written down.",
      },
      {
        q: "What about accuracy and mistakes?",
        a: "We scope AI features so that errors are visible and correctable: a review step before anything is committed, confidence thresholds, and a record of what the system did. We do not put an unreviewed model output in front of your customers.",
      },
      {
        q: "What happens to our data?",
        a: "We agree the data handling before anything is built: what is sent where, what is retained, and which processing can stay inside your own infrastructure. If a provider's retention terms do not suit your business, that rules the provider out.",
      },
      {
        q: "Do we need to replace our existing software?",
        a: "Usually not. Most automation work connects systems you already run. Replacement is a separate decision and a different conversation.",
      },
      {
        q: "How do you price automation work?",
        a: "By scope, after the process mapping. The mapping phase is small and bounded, and it is what makes a fixed price possible for the build.",
      },
    ],
    related: ["software-development", "website-development", "digital-marketing"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "branding-ui-ux",
    pillar: "creative",
    name: "Branding & UI/UX",
    title: "A brand that holds together everywhere it appears",
    outcome:
      "A clear identity and a design system your website, product and campaigns can all be built from.",
    summary:
      "Brand identity, visual systems and product design: logo, type, colour, interface and the flows people move through.",
    metaTitle: "Branding & UI/UX",
    metaDescription:
      "ASCND builds brand identity, visual systems and UI/UX design for websites and applications, with design tokens and a developer-ready handover.",
    problem: {
      heading: "Six versions of the logo and no agreement on which is right",
      body: "Brands fall apart in the details. The deck uses one blue, the website another. The app is designed screen by screen, so nothing is reusable. Every new piece of collateral becomes a fresh argument because there is no system to defer to.",
      signals: [
        "Marketing material looks like it came from several different companies",
        "No one can say what the brand colours or typefaces actually are",
        "Designs are handed to developers as flat images with no specification",
        "Users get stuck in a flow and you do not know where",
      ],
    },
    deliverables: [
      {
        title: "Brand identity",
        body: "Logo and mark, typography, colour system, spacing and the rules that govern how they combine. Delivered as working files, not screenshots.",
      },
      {
        title: "Visual direction",
        body: "The tone of the brand expressed concretely (imagery, graphic language, motion character) so new work has a reference to be judged against.",
      },
      {
        title: "Brand guidelines",
        body: "A practical document covering usage, clear space, incorrect applications and the small decisions people otherwise ask about repeatedly.",
      },
      {
        title: "UI design",
        body: "Interface design for websites and applications, built as a component library with states, variants and responsive behaviour defined.",
      },
      {
        title: "UX flows",
        body: "The paths through your product mapped before they are designed: entry points, decisions, error and empty states, and what happens when something fails.",
      },
      {
        title: "Design tokens and handover",
        body: "Colour, type and spacing exported as tokens a developer can implement directly, with annotated specifications. The build should match the design because it is reading the same values.",
      },
    ],
    process: [
      discovery,
      {
        index: "02",
        title: "Direction",
        body: "A small number of distinct directions, each with a rationale. We present the reasoning, not a wall of options to pick from on instinct.",
      },
      {
        index: "03",
        title: "Development of the chosen route",
        body: "The agreed direction worked out in full: type scale, colour ramps, spacing, components, and how it behaves on the formats you actually use.",
      },
      {
        index: "04",
        title: "Application",
        body: "The system applied to real surfaces (website, product screens, social templates, documents) because a system is only proven by use.",
      },
      {
        index: "05",
        title: "Review",
        body: "A structured round of feedback against the brief, then refinement. Changes are made to the system so they propagate everywhere.",
      },
      {
        index: "06",
        title: "Handover",
        body: "Files, tokens, guidelines and a walkthrough with whoever will use them next, whether that is our developers or yours.",
      },
    ],
    faqs: [
      {
        q: "Do you redesign existing logos?",
        a: "Sometimes the right answer is to keep the mark and fix everything around it: type, colour, spacing and application. We will tell you which case you are in before quoting a full identity.",
      },
      {
        q: "Can you design without building?",
        a: "Yes. Design can be delivered as a standalone engagement with a developer-ready handover for your own team.",
      },
      {
        q: "What design tools do you work in?",
        a: "Figma for interface and brand work, with components and tokens structured so the file stays usable after the project ends.",
      },
      {
        q: "How many revision rounds are included?",
        a: "Two structured rounds at each stage is the normal arrangement, and it is stated in the proposal. Structured means feedback consolidated and given against the brief, which is what keeps a project from drifting.",
      },
      {
        q: "Do you do UX research?",
        a: "We do proportionate research: understanding the users, reviewing what existing analytics or support tickets already tell you, and testing flows where the stakes justify it. We will not sell a research programme a project this size does not need.",
      },
    ],
    related: ["website-development", "software-development", "social-media"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "digital-marketing",
    pillar: "growth",
    name: "Digital Marketing",
    title: "Marketing measured against the business, not the dashboard",
    outcome:
      "A strategy with defined channels, a realistic budget and KPIs you agreed to before the spend started.",
    summary:
      "Digital strategy, SEO, campaign planning, paid advertising and reporting that connects back to enquiries.",
    metaTitle: "Digital Marketing",
    metaDescription:
      "ASCND provides digital marketing strategy, SEO, campaign planning, paid advertising and analytics reporting with clearly defined KPIs.",
    problem: {
      heading: "Spend going out, and no way to tell what it bought",
      body: "Impressions are not customers. Plenty of businesses are spending on ads and content while nobody can trace a single enquiry back to a channel. Without tracking in place and a defined objective, optimisation is guesswork with a budget attached.",
      signals: [
        "You cannot say which channel produced last month's enquiries",
        "Ad spend continues out of habit rather than evidence",
        "The site does not rank for the terms your buyers actually search",
        "Reports arrive full of metrics that do not map to revenue",
      ],
    },
    deliverables: [
      {
        title: "Digital strategy",
        body: "Audience, positioning, channel selection and a budget allocation, written down with the assumptions visible so they can be challenged.",
      },
      {
        title: "SEO",
        body: "Technical fixes, site structure, keyword and intent research, on-page optimisation and a content plan targeting terms with genuine commercial intent.",
      },
      {
        title: "Campaign planning",
        body: "Campaign objectives, messaging, creative requirements and a timeline, so production and spend are not improvised week to week.",
      },
      {
        title: "Paid advertising",
        body: "Search and social campaign setup, audience and creative testing, and ongoing optimisation against the agreed objective.",
      },
      {
        title: "Analytics and tracking",
        body: "GA4, conversion events and the tracking needed to attribute an enquiry to a source, configured before a campaign starts, not after.",
      },
      {
        title: "Reporting",
        body: "A regular report covering what was done, what it cost, what it produced and what changes next. Short, honest, and readable in five minutes.",
      },
    ],
    process: [
      {
        index: "01",
        title: "Audit",
        body: "What exists today: current traffic, rankings, tracking setup, previous campaigns and where the gaps are. The audit is the baseline everything later is measured against.",
      },
      {
        index: "02",
        title: "Strategy",
        body: "Objectives, target audience, channel mix, budget and KPIs agreed in writing before any spend is committed.",
      },
      {
        index: "03",
        title: "Set up tracking",
        body: "Analytics, conversion events and attribution configured and verified. If results cannot be measured, the work does not start.",
      },
      {
        index: "04",
        title: "Execute",
        body: "Campaigns built and launched, SEO changes implemented, content produced to the plan.",
      },
      {
        index: "05",
        title: "Review",
        body: "Scheduled reviews against the KPIs with the actual numbers, including the things that did not work.",
      },
      {
        index: "06",
        title: "Optimise",
        body: "Reallocating budget, iterating creative and refining targeting based on what the data shows rather than what was assumed.",
      },
    ],
    faqs: [
      {
        q: "How long before SEO shows results?",
        a: "Technical fixes can register within weeks. Ranking for competitive commercial terms usually takes months of consistent work, and depends on your site's existing authority and the competition. Anyone promising a fixed ranking by a fixed date is guessing.",
      },
      {
        q: "What budget do I need for paid ads?",
        a: "Enough to gather statistically useful data in a reasonable period, which depends entirely on your market's cost per click and your conversion rate. We will model it with you during strategy rather than quote a number blind.",
      },
      {
        q: "Do you guarantee results?",
        a: "No, and we would be cautious of anyone who does. What we commit to is a defined scope of work, agreed KPIs, tracking that actually measures them, and honest reporting, including when something is not working.",
      },
      {
        q: "Can you work with our existing website?",
        a: "Yes. The audit will tell you whether the site is capable of converting the traffic a campaign would send it. Sometimes fixing the site is the higher-return first move, and we will say so.",
      },
      {
        q: "Is this a retainer or a project?",
        a: "Strategy and audit work well as fixed-scope projects. Ongoing SEO and campaign management need continuity, so they are usually a monthly arrangement with a defined scope and a notice period.",
      },
    ],
    related: ["social-media", "website-development", "branding-ui-ux"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "social-media",
    pillar: "growth",
    name: "Social Media",
    title: "A social presence with a plan behind it",
    outcome:
      "A platform strategy, a content calendar you can actually sustain, and creative that looks like your brand.",
    summary:
      "Platform strategy, content planning, creative production, copywriting and day-to-day management.",
    metaTitle: "Social Media",
    metaDescription:
      "ASCND provides social media strategy, content calendars, creative production, copywriting and account management, with paid support where agreed.",
    problem: {
      heading: "Posting when somebody remembers to",
      body: "Social media fails on consistency far more often than on creativity. Accounts go quiet for three weeks, then produce four posts in a day. Nothing connects to a campaign, the visual language shifts every month, and comments go unanswered.",
      signals: [
        "Posting is reactive and stops whenever the team gets busy",
        "Content does not look like the rest of the brand",
        "No one owns replies and messages",
        "You are on five platforms and doing none of them properly",
      ],
    },
    deliverables: [
      {
        title: "Platform strategy",
        body: "Which platforms are worth your time given your audience and capacity, and just as importantly, which to drop.",
      },
      {
        title: "Content calendar",
        body: "A planned schedule with themes, formats and posting cadence, built around what can realistically be sustained month after month.",
      },
      {
        title: "Creative production",
        body: "Graphics, short-form video edits and templates built from your brand system, so output stays consistent as volume grows.",
      },
      {
        title: "Copywriting",
        body: "Captions and copy in a defined brand voice, written for the platform rather than copied across all of them.",
      },
      {
        title: "Publishing and management",
        body: "Scheduling, publishing and community management, with an agreed response time and an escalation route for anything sensitive.",
      },
      {
        title: "Paid campaign support",
        body: "Where agreed, paid amplification of organic content with targeting, budget management and reporting.",
      },
    ],
    process: [
      discovery,
      {
        index: "02",
        title: "Audit and strategy",
        body: "Current accounts, what has performed, and what competitors are doing, followed by a platform plan, content pillars and a cadence.",
      },
      {
        index: "03",
        title: "Creative system",
        body: "Templates, formats and a visual approach derived from your brand, so posts are recognisably yours before anyone reads the handle.",
      },
      {
        index: "04",
        title: "Production",
        body: "Content produced in batches against the calendar, with an approval step before anything is scheduled.",
      },
      {
        index: "05",
        title: "Publish and engage",
        body: "Scheduled publishing, monitoring and replies within the agreed window.",
      },
      {
        index: "06",
        title: "Report and adjust",
        body: "A monthly review of what performed, what did not, and what the next cycle changes as a result.",
      },
    ],
    faqs: [
      {
        q: "Which platforms should we be on?",
        a: "The ones where your buyers are and where you can sustain the format. For most businesses that is one or two platforms done properly, not five done badly. The audit will give you a specific recommendation.",
      },
      {
        q: "Do you handle replies and direct messages?",
        a: "Where that is in scope, yes, with an agreed response window and a clear escalation route for complaints, sales enquiries or anything sensitive. Some clients prefer to keep replies in-house, which works too.",
      },
      {
        q: "Who approves content before it goes out?",
        a: "You do. Content is delivered to the calendar ahead of schedule with time for review. Where a client prefers it, we agree standing approval for recurring formats to keep the process from becoming a bottleneck.",
      },
      {
        q: "Can you produce video?",
        a: "We produce short-form edits and motion graphics from supplied or sourced footage. Full production shoots are arranged separately and quoted as part of the project.",
      },
      {
        q: "How do you measure social media?",
        a: "Against what you need from it. Reach and engagement for awareness; link clicks, profile visits and enquiries where the goal is demand. We agree which metrics matter at the start so reporting is not a selection of flattering numbers.",
      },
    ],
    related: ["digital-marketing", "branding-ui-ux", "website-development"],
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);

export const servicesByPillar = (pillarId: string) =>
  services.filter((service) => service.pillar === pillarId);

/** The five-step process shown on the homepage. */
export const howWeWork: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    body: "We learn the business, the people who use what we build and the constraint that really governs the project, usually time or budget, occasionally both.",
  },
  {
    index: "02",
    title: "Strategize",
    body: "Scope, structure and approach, written down. What the first version includes, what it does not, and how we will know it worked.",
  },
  {
    index: "03",
    title: "Build",
    body: "Design and development in short cycles with a reviewable result at the end of each. You see the work continuously rather than at the end.",
  },
  {
    index: "04",
    title: "Launch",
    body: "Testing across devices, forms and failure states verified, analytics and metadata checked, then deployment and a proper handover.",
  },
  {
    index: "05",
    title: "Grow",
    body: "What happens after launch: fixes, iteration on what real usage reveals, and the marketing work that puts it in front of people.",
  },
];
