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
  bio: "I'm a software and AI engineer from Sri Lanka focused on turning messy LLM prototypes into fast, reliable products. I enjoy designing clean system boundaries, agentic workflows, and developer tools that stay predictable under real-world load.",
  skills: ["LLM Apps", "AI Agents", "MCP / RAG", "TypeScript", "Go", "AWS / Azure"],
}

export const socials = [
  { label: "GitHub", href: "https://github.com/apLanka" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aplanka/" },
  { label: "X", href: "https://x.com/pasindulanka" },
]

export const navLinks: { label: string; href: string }[] = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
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
    role: "Freelance Full Stack Software Engineer",
    org: "Tradeklar",
    note: "Full-stack architecture, performance caching, and applied AI workflows",
    period: "Aug 2026 – Present",
    current: true,
  },
  {
    role: "Full Stack Software Engineer",
    org: "Metarune Labs",
    note: "Real-time chat platform (100K+ users, $10M+ revenue), AWS Lambda & SQS, led 7+ frontend engineers",
    period: "Nov 2024 – Mar 2026",
  },
  {
    role: "Associate Software Engineer",
    org: "Metarune Labs",
    note: "Node.js REST APIs, Next.js, React Native, and Jest/Vitest/Playwright testing",
    period: "Apr 2023 – Nov 2024",
  },
  {
    role: "Trainee Software Engineer",
    org: "Metarune Labs",
    note: "Frontend, backend, and React Native application foundations",
    period: "Nov 2022 – Apr 2023",
  },
]

export const educationAndCerts: {
  title: string
  org: string
  period: string
}[] = [
  {
    title: "B.Sc. (Hons) in Information Technology (Software Engineering)",
    org: "SLIIT",
    period: "2023 – 2027",
  },
  {
    title: "Azure AI Apps and Agents Developer Associate (AI-103)",
    org: "Microsoft",
    period: "Aug 2026",
  },
  {
    title: "AI Engineer for Developers Associate",
    org: "DataCamp",
    period: "2026",
  },
]
