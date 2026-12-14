/* ---------------------------------------------------------------------------
 * ASCND — About page content.
 *
 * The brief: "Keep the story authentic and do not imply a large team or
 * office if inaccurate." Nothing here claims headcount, offices, years in
 * business, client counts or awards.
 *
 * The founder biography below is written from the brand positioning in the
 * brief and is marked `approved: false`. See content/README.md — replace it
 * with ASCND's own approved text before launch.
 * ------------------------------------------------------------------------- */

export const story = {
  eyebrow: "Our story",
  heading: "ASCND exists because most businesses are let down by their software, not their ambition",
  paragraphs: [
    "A business rarely stalls for want of a good idea. It stalls because the website does not explain what the company does, because an important process runs on a spreadsheet nobody trusts, or because the brand says one thing on a business card and something else entirely online.",
    "ASCND was founded to close that gap. We build the technology a business runs on, design the brand it is recognised by, and run the marketing that puts both in front of the right people, as one connected capability rather than three suppliers who have never spoken to each other.",
    "We are deliberately direct about scope. We will tell you when a simpler solution would serve you better, when a project should be phased, and when something you have asked for is not worth building. That is usually the most valuable thing a technology partner can do.",
  ],
};

export const mission = {
  title: "Mission",
  body: "To give growing businesses the kind of technology, design and marketing normally reserved for companies several times their size, built properly, explained plainly and priced honestly.",
};

export const vision = {
  title: "Vision",
  body: "A business should be able to automate the work that wastes its time and build the products its customers want, without needing a large in-house technical team to do it.",
};

export const values: { index: string; title: string; body: string }[] = [
  {
    index: "01",
    title: "Say the real number",
    body: "Honest timelines, honest scope and honest limitations, before a project starts, not when it slips. If we cannot do something well, we say so.",
  },
  {
    index: "02",
    title: "Build it to be maintained",
    body: "Clean, documented, conventional code and design systems that someone else can pick up. You own what we build, including the parts that make it maintainable.",
  },
  {
    index: "03",
    title: "Solve the business problem",
    body: "Technology is the means. We start from what the business needs to change and work backwards to the smallest thing that achieves it.",
  },
  {
    index: "04",
    title: "Measure what matters",
    body: "Enquiries, time saved, error rates, tasks completed. Vanity metrics make reports longer and decisions worse.",
  },
];

export const differentiators: { title: string; body: string }[] = [
  {
    title: "Technology-led thinking",
    body: "The engineering comes first. Design decisions are made knowing what is buildable, maintainable and fast, not discovered afterwards during handover.",
  },
  {
    title: "Creative problem-solving",
    body: "Design is treated as a way to make something clearer and easier to use, not a layer of decoration applied at the end.",
  },
  {
    title: "Business-focused delivery",
    body: "Scope is driven by what moves the business. Phasing, trade-offs and what to leave out are discussed openly, with the reasoning visible.",
  },
  {
    title: "Support from build through growth",
    body: "Launch is the middle of the project, not the end. The same team that built it handles iteration and the marketing that follows.",
  },
];

export const approach = {
  heading: "How we work with you",
  paragraphs: [
    "Every engagement starts with discovery: a working session, not a sales call. We want to understand the business, the people who will use what we build, the deadline and the budget that actually governs the decision.",
    "From there the work is scoped in writing: what is included, what is not, what it costs and when it lands. Projects run in short cycles with something reviewable at the end of each, so you are never waiting until the end to find out what you are getting.",
    "You will deal with the people doing the work. Questions get answered by whoever wrote the code or drew the design, which removes a layer of translation that slows most agency projects down.",
  ],
};

export const founder = {
  name: "Abdul Razzaq",
  role: "Founder, ASCND",
  image: "/images/abdul-razzaq.png",
  approved: true,
  short:
    "Abdul Razzaq is a Full Stack AI Engineer, and the founder of ASCND.",
  bio: [
    "Abdul Razzaq is a Full Stack AI Engineer, and the founder of ASCND. Driven by a passion for technology, innovation, and problem-solving, he founded ASCND with a vision to help businesses transform their ideas into meaningful digital solutions.",
    "With a background in software development and artificial intelligence, he believes technology should do more than just solve problems, it should create opportunities, simplify operations, and help businesses move forward.",
    "His vision for ASCND is to bring technology, creativity, and digital strategy together under one roof. From developing custom software and intelligent applications to building impactful websites and strengthening digital brands, he aims to deliver solutions that create real value.",
    "Beyond development, Abdul is passionate about learning, teaching, and exploring emerging technologies, particularly AI and automation.",
  ],
  philosophy: {
    lead: "His philosophy is simple:",
    quote: "Build smarter. Think bigger. Keep ascending.",
  },
};
