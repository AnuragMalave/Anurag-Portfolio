import { profile } from "@/lib/profile";

export type Project = {
  slug: string;
  title: string;
  short: string;
  tags: string[];
  image: string;
  imageAlt?: string;
  comingSoon?: boolean;
};

export const projects: Project[] = [
  {
    slug: "schaeffler",
    title: "Schaeffler | AI MBD",
    short:
      "A human-centred approach to Agentic AI, designed to simplify complex engineering workflows, reduce requirement ambiguity and help automotive engineers evaluate AI-generated code.",
    tags: ["Enterprise UX", "Agentic AI"],
    image: "/projects/schaeffler/schaeffler-ai-model-based-development-4k.png",
  },
  {
    slug: "schaeffler-sw-extension",
    title: "Schaeffler | SW Extension",
    short: "UX design work on Schaeffler’s software extension project.",
    tags: ["UX Design", "Software Extension"],
    image: "/projects/schaeffler-sw-extension/schaeffler-ai-sw-floating-mockup-4k.png",
    imageAlt: "Schaeffler AI-assisted software build dashboard mockup",
    comingSoon: true,
  },
  {
    slug: "t-mobile",
    title: "T-Mobile",
    short: "UX design work for T-Mobile.",
    tags: ["UX Design", "Telecommunications"],
    image: "/projects/t-mobile/cover.svg",
    imageAlt: "Typographic project cover for T-Mobile",
    comingSoon: true,
  },
  {
    slug: "post-trade-exceptions-nucleus",
    title: "Post-Trade Exceptions (Nucleus)",
    short: "UX design work on Post-Trade Exceptions (Nucleus).",
    tags: ["UX Design", "Post-Trade"],
    image: "/projects/nucleus/cover.svg",
    imageAlt: "Typographic project cover for Post-Trade Exceptions, Nucleus",
    comingSoon: true,
  },
];

export const clients = [
  { name: "Opera", file: "opera.png" },
  { name: "IHCL", file: "IHCL.png" },
  { name: "Vivanta", file: "Vivanta.png" },
  { name: "MTU", file: "MTU.png" },
  { name: "TUS", file: "TUS.png" },
  { name: "ReSHAPE", file: "Reshape.png" },
  { name: "Digital Warehouse", file: "DWH.png" },
  { name: "WOCK", file: "WOCK.png" },
  { name: "Dynamo Partners", file: "DP.png" },
  { name: "Kapica", file: "Kapica.png" },
  { name: "KraftCode", file: "Kraftcode.png" },
  { name: "Propstack", file: "Propstack.png" },
];

export const experience = [
  {
    company: profile.role,
    meta: "AI-based projects · Human-in-the-loop workflows",
    date: profile.experience,
  },
];

export type Block =
  | { type: "text"; heading: string; body: string[] }
  | { type: "images"; images: string[] }
  | { type: "phones"; images: string[] }
  | { type: "features"; items: { n: string; title: string; body: string }[] }
  | { type: "stats"; items: { v: string; l: string }[] }
  | { type: "source"; text: string };

export type CaseStudy = {
  slug: string;
  title: [string, string];
  client: string;
  industry: string;
  year: string;
  services: string;
  cover: string;
  intro: string[];
  blocks: Block[];
  next: string;
};

const w = (n: number) => `/assets/work/wholesale-${n}.jpg`;
const r = (n: number) => `/assets/work/reshape-${n}.jpg`;
const g = (n: number) => `/assets/work/gainz-${n}.jpg`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "gainz",
    title: ["Gainz: Connecting Trainers and", "Clients Through One App"],
    client: "Gainz",
    industry: "Fitness & Wellness",
    year: "2025",
    services: "Product Design",
    cover: "/assets/work/gainz-cover.jpg",
    intro: [
      "Gainz is a coaching app that connects personal trainers and their clients in one place. A trainer builds a workout and nutrition plan, and it shows up directly in the client's day, no separate spreadsheets, PDFs, or messaging back and forth to track progress.",
    ],
    blocks: [
      {
        type: "text",
        heading: "The Approach",
        body: [
          "Nutrition tracking and workout programming are each complicated systems on their own. Building both into a single app, without it feeling like two different products stuck together, was the core design problem, especially on a timeline under three months.",
        ],
      },
      { type: "phones", images: [g(1), g(2), g(3)] },
      {
        type: "text",
        heading: "Scheduling across every sport",
        body: [
          "The calendar handles scheduling across multiple sports, weightlifting, swimming, running, and more, in one view, with each session building out into a full workout plan: exercises, sets, reps, and rest, mapped against the muscle groups it trains.",
        ],
      },
      {
        type: "text",
        heading: "Training in the moment",
        body: [
          "Once a session starts, the app switches into a focused live-workout mode: one exercise at a time, full-bleed photography, and just the numbers that matter, set, tempo, weight, and time. Rest periods get the same clear treatment, with a countdown and the option to skip straight to the next exercise.",
        ],
      },
      { type: "phones", images: [g(4), g(5), g(6)] },
      {
        type: "text",
        heading: "Built for how a trainer actually works",
        body: [
          "Creating a new session is a short form, title, date, recurrence, duration, and exercises, built to be fast enough that a trainer can build a week of programming without it feeling like data entry. And for the client, the day extends past sets and macros too, with a knowledge base and guided meditation reachable from the same central menu.",
        ],
      },
      {
        type: "text",
        heading: "The Outcome",
        body: [
          "Gainz is built and ready, with the client-facing app complete across scheduling, nutrition, and live workout tracking. It hasn't launched publicly yet, so there's no usage data to report, the trainer-facing dashboard is the next piece of the product to come together.",
        ],
      },
    ],
    next: "reshape",
  },
  {
    slug: "reshape",
    title: ["Reshape: A Skills Platform for", "a Region in Transition"],
    client: "Reshape",
    industry: "Workforce Development / EdTech",
    year: "2025",
    services: "Product Design, Design System",
    cover: "/assets/work/reshape-cover.jpg",
    intro: [
      "Reshape is a skills and career-development platform built for Ireland's Midlands region, part of a Government of Ireland and EU-funded programme supporting communities affected by the shift away from carbon-intensive industry. It exists to help people in the region map their skills, close gaps, and find a real path to their next job, while giving employers and training providers the same regional picture from their side of the table.",
      "I joined as the product designer, working from an early logo and a small set of brand colors, to design the platform from the ground up, for four very different people who all needed to use the same system.",
    ],
    blocks: [
      {
        type: "text",
        heading: "The challenge",
        body: [
          "Most platforms are hard enough to design for one audience. Reshape needed to work for four, at once, inside the same product: a person figuring out what skills they have and what to do next, an employer trying to see gaps across their team, a training provider trying to plan courses around real regional demand, and program staff overseeing all of it.",
          "Each of those people needed something different from the same data. Get the balance wrong, and you end up with a platform that technically serves everyone but genuinely helps no one.",
        ],
      },
      { type: "images", images: [r(1), r(2), r(3)] },
      {
        type: "text",
        heading: "The approach",
        body: [
          "Instead of designing four separate products that happened to share a login, I designed one shared way of representing a skill, a structural language used consistently everywhere, just weighted differently depending on who's looking at it. Employers see it aggregated across their team as gaps and hiring matches. Training providers see it again as regional demand, to help plan what to actually offer next.",
          "For the person at the center of it, that shared language becomes a full skill profile: a nested taxonomy of hard skills, soft skills, knowledge and language, each broken down by category and completion, alongside an interactive skill graph that shows how everything connects, not just a list, but a map of where someone's strengths cluster and where the gaps sit.",
          "From there, a guided pathway wizard turns that profile into a plan: pick a goal, see the skills it needs, get a sequenced set of courses to close the distance, and track progress against it over time. The same experience holds up on mobile, not as a stripped-down companion view, but as the same system.",
          "The system also closes its own loop: when someone's missing a skill and there's genuinely no course available to teach it, that gap doesn't just disappear, it gets logged and surfaced to training providers as a signal for what to build next. The platform doesn't just point people at existing courses; it helps shape which new ones get created.",
        ],
      },
      { type: "images", images: [r(4), r(5)] },
      {
        type: "text",
        heading: "The outcome",
        body: [
          "An independent economic impact assessment by Indecon Economic Consultants, commissioned separately from the ReSHAPE team, which matters for credibility, confirmed the platform is delivering real, measurable regional impact.",
        ],
      },
      {
        type: "stats",
        items: [
          { v: "€7M", l: "Economic impact from a €4.15M investment, independently verified." },
          { v: "2,064", l: "Learners supported through funded upskilling across the Midlands." },
          { v: "82%", l: "Of employees say the platform made them more productive." },
          { v: "98", l: "Enterprises supported across the region." },
        ],
      },
      {
        type: "source",
        text: "Source: Indecon Economic Consultants assessment, reported by Business Plus and HR Awards Ireland, July 2026.",
      },
    ],
    next: "unifying-the-product-ecosystem-for-scale",
  },
  {
    slug: "unifying-the-product-ecosystem-for-scale",
    title: ["Designing the System for", "a Wholesale Platform"],
    client: "World of CD Keys",
    industry: "Gaming / Digital Distribution",
    year: "2023–2026",
    services: "Product Design, Design Systems",
    cover: "/assets/work/wholesale-cover.jpg",
    intro: [
      "World of CD Keys is a Swiss wholesale distributor, selling digital game keys to reseller partners around the world through both a dashboard and an API. The platform was originally built by developers, feature by feature, with no shared design language behind it.",
      "I joined as the sole product designer, working closely with the product manager, to fix that, and then to keep building on top of it. Three to four years later, that work spans nearly every part of the business.",
    ],
    blocks: [
      {
        type: "text",
        heading: "From inconsistency to a system",
        body: [
          "The platform wasn't broken, it was shipping, and the business was growing. But nothing agreed with itself. The same type of action looked and worked differently depending on which part of the app you were in, because there was no shared foundation to build from. For a team living inside this platform for hours every day, that added friction to almost everything.",
          "The first job wasn't to redesign individual screens. It was to design the system the platform should have had from the start, the components, patterns, and logic every future screen could be built from instead of reinvented each time.",
          "The clearest proof it worked: problems that used to get solved differently everywhere they appeared, like correcting an order, a delivery, or an invoice after the fact, now get solved once, the same way, everywhere. Learn it in one place, and you already understand it everywhere else.",
        ],
      },
      { type: "images", images: [w(1), w(2), w(3), w(4)] },
      {
        type: "text",
        heading: "Building on top of it",
        body: [
          "With that foundation in place, the real work began. Over the following years, working alongside the WOCK team, I designed and shipped a long, continuous stream of features across every part of the business, not a handful of big launches, but dozens of shipped improvements, month after month: new tools for partners, deeper reporting, smarter search, third-party integrations, notification systems, security controls, and a support-and-dispute workflow that turned \u201cI don't know what happened\u201d into a traceable, resolvable process.",
        ],
      },
      {
        type: "features",
        items: [
          {
            n: "01",
            title: "Dispute tracing & resolution",
            body: "A structured way to trace and resolve disputes: instead of digging through records by hand, support can trace any item back through its full history in one click, and resolve it the same way every time.",
          },
          {
            n: "02",
            title: "Partner-facing platform",
            body: "A partner-facing side of the platform, including white-label customization and real-time notifications, so partners aren't just using the system, they're represented in it.",
          },
          {
            n: "03",
            title: "Platform-wide dark mode",
            body: "For a team that spends full working days inside this software.",
          },
        ],
      },
      { type: "images", images: [w(5), w(6), w(7), w(8), w(9)] },
      {
        type: "text",
        heading: "The outcome",
        body: [
          "Three to four years in, the platform is genuinely consistent across every part of the business it touches. That's the visible result of building the foundation first, and it's what made everything built afterward faster to design and ship, not formally measured, but obvious in practice to anyone who's worked in both the old version and the new one.",
        ],
      },
      {
        type: "stats",
        items: [
          { v: "2M+", l: "Orders processed through the platform in 2025." },
          { v: "4.5M+", l: "Keys delivered in 2025." },
        ],
      },
    ],
    next: "gainz",
  },
];
