export type NavIcon = "briefcase" | "user" | "pen" | "message"

export const profile = {
  name: "Pasindu Lanka",
  firstName: "Pasindu",
  brand: "Lanka",
  role: "AI & Software Engineer",
  url: "https://www.pasindulanka.me",
  email: "hello@pasindulanka.me",
  location: "Colombo, LK",
  available: true,
  avatar: "/brand/me.jpg",
  subtitle:
    "AI & Software Engineer building production LLM applications, agentic workflows, and distributed backends that stay fast and reliable.",
  bio: "B.Sc. Software Engineering undergraduate at SLIIT & ex-Software Engineer at Metarune Labs (100K+ users). Microsoft Certified Azure AI-103. Focused on production LLM applications, agentic workflows, and distributed backends.",
  skills: ["LLM Apps", "AI Agents", "MCP / RAG", "TypeScript", "Go", "AWS / Azure"],
}

export const socials = [
  { label: "GitHub", href: "https://github.com/apLanka" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aplanka/" },
  { label: "X", href: "https://x.com/pasindulanka" },
]

export const navLinks: { label: string; href: string; icon: NavIcon }[] = [
  { label: "Work", href: "/#work", icon: "briefcase" },
  { label: "About", href: "/#about", icon: "user" },
  { label: "Writing", href: "/#writing", icon: "pen" },
  { label: "Contact", href: "/#contact", icon: "message" },
]

export type Project = {
  slug: string
  title: string
  category: string
  type: string
  year: string
  summary: string
  overview: string
  architecture: string[]
  decisions: { title: string; body: string }[]
  stack: string[]
  links: { label: string; href: string }[]
  image: string
}

export const projects: Project[] = [
  {
    slug: "wallflox",
    title: "Wallflox",
    category: "AI Product",
    type: "Next.js",
    year: "2026",
    summary:
      "Orchestrated AI image generation platform turning rough ideas into finished wallpapers via Gemini & Leonardo AI on Cloudflare R2.",
    overview:
      "Wallflox turns a rough idea into a finished wallpaper. Instead of exposing a single model, it orchestrates several: one refines the prompt, another renders the image, and the result is stored and served from the edge.",
    architecture: [
      "Idea input",
      "Gemini prompt refinement",
      "Leonardo AI generation",
      "Cloudflare R2 storage",
      "Edge delivery",
    ],
    decisions: [
      {
        title: "Orchestrate, don't couple",
        body: "Each model sits behind a narrow provider interface, so models can be swapped or combined without touching the product layer.",
      },
      {
        title: "Object storage for outputs",
        body: "Generated images live in Cloudflare R2, keeping serving cheap and fast with no egress surprises.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Gemini", "Leonardo AI", "Cloudflare R2"],
    links: [{ label: "Live demo", href: "https://wallflox-2opr.vercel.app/" }],
    image: "/projects/wallflox.png",
  },
  {
    slug: "tradeklar",
    title: "Tradeklar",
    category: "Freelance",
    type: "Full-Stack",
    year: "2026",
    summary:
      "EU TARIC/CBAM customs and landed-cost calculation platform built with Next.js, NestJS, and automated freight scrapers.",
    overview:
      "Tradeklar helps importers understand what a shipment will really cost in the EU. It combines TARIC tariff data and CBAM obligations with live freight rates into a single landed-cost figure.",
    architecture: [
      "Next.js client",
      "NestJS API",
      "TARIC / CBAM rules engine",
      "Freight scrapers",
      "Landed-cost result",
    ],
    decisions: [
      {
        title: "Rules separated from the UI",
        body: "Customs and CBAM logic lives in the NestJS service as testable units, so rule changes never ripple into the interface.",
      },
      {
        title: "Automated freight data",
        body: "Scrapers refresh freight rates on a schedule, so calculations use current numbers instead of manual entry.",
      },
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "TARIC", "CBAM"],
    links: [],
    image: "/projects/tradeklar.png",
  },
  {
    slug: "reliable-queue",
    title: "Reliable Queue",
    category: "Open Source",
    type: "TypeScript",
    year: "2026",
    summary:
      "MIT-licensed npm task queue with priority scheduling, concurrency limits, retries, and browser persistence for flaky async workloads.",
    overview:
      "Reliable Queue is a small TypeScript task queue for work that fails often: LLM calls, rate-limited APIs, and flaky networks. It gives you priorities, concurrency limits, and retries without a heavy runtime.",
    architecture: [
      "Enqueue task",
      "Priority scheduler",
      "Concurrency limiter",
      "Retry with backoff",
      "Browser persistence",
    ],
    decisions: [
      {
        title: "Small surface area",
        body: "A focused API that does scheduling, limits, and retries well, rather than a general job framework.",
      },
      {
        title: "Persistence in the browser",
        body: "Queued work survives reloads, so long-running LLM tasks are not lost when a tab closes.",
      },
    ],
    stack: ["TypeScript", "npm", "MIT License"],
    links: [{ label: "Live demo", href: "https://reliable-queue-web.vercel.app/" }],
    image: "/projects/reliable-queue.png",
  },
  {
    slug: "trunkward",
    title: "Trunkward",
    category: "Dev Tool",
    type: "Go",
    year: "2026",
    summary:
      "Stacked-PR CLI and serial merge queue engine in Go with GitHub check gating and PostgreSQL persistence.",
    overview:
      "Trunkward makes stacked pull requests practical. A CLI manages the stack locally, while a serial merge queue lands each change onto trunk only after its GitHub checks pass.",
    architecture: [
      "Go CLI",
      "Stack of PRs",
      "Serial merge queue",
      "GitHub check gating",
      "PostgreSQL state",
    ],
    decisions: [
      {
        title: "Serial by design",
        body: "Merging one change at a time keeps trunk green and makes every merge easy to reason about.",
      },
      {
        title: "Durable queue state",
        body: "PostgreSQL persists the queue, so restarts never lose or reorder pending merges.",
      },
    ],
    stack: ["Go", "PostgreSQL", "GitHub API"],
    links: [],
    image: "/projects/trunkward.png",
  },
]

export const experience: {
  role: string
  org: string
  note?: string
  period: string
  current?: boolean
}[] = [
  {
    role: "Freelance AI & Software Engineer",
    org: "Tradeklar",
    period: "Aug 2026 – Present",
    current: true,
  },
  {
    role: "Software Engineer",
    org: "Metarune Labs",
    note: "100K+ users, multi-tenant AWS & LLM features",
    period: "2023 – 2026",
  },
  {
    role: "Azure AI Apps & Agents Developer Associate (AI-103)",
    org: "Microsoft",
    period: "Aug 2026",
  },
  {
    role: "B.Sc. (Hons) Software Engineering",
    org: "SLIIT",
    period: "2023 – 2027",
  },
]

export const writing = [
  {
    title: "Three Signs Your Application Needs Caching (and Two Signs It Doesn't)",
    date: "2025-03",
    href: "https://medium.com/@pasindulanka/three-signs-your-application-needs-caching-and-two-signs-it-doesnt-8552e5609ae8",
  },
  {
    title: "Caching Everything: Why More Cache Doesn't Mean Better Performance",
    date: "2025-02",
    href: "https://medium.com/@pasindulanka/caching-everything-why-more-cache-doesnt-mean-better-performance-ce29b43d1f1a",
  },
  {
    title: "REST vs GraphQL vs gRPC: What Actually Works in Production",
    date: "2024-11",
    href: "https://medium.com/@pasindulanka/rest-vs-graphql-vs-grpc-what-actually-works-in-production-8b87eff3f5b4",
  },
]
