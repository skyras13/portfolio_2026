export type Experience = {
  date: string;
  role: string;
  company: string;
  type: string;
  current?: boolean;
  desc: string;
  tags: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    date: "Oct 2025 — Now",
    role: "Lead Software Developer",
    company: "Dorado Software",
    type: "Full-time · Remote · Networking + AI",
    current: true,
    desc: "Leading development across enterprise network management and orchestration products. Driving architecture and roadmap across a distributed team. Primary technical contributor on an MCP-based AI tool for network and data-center management.",
    tags: ["Network Management", "Orchestration", "AI", "MCP", "Team Lead"],
  },
  {
    date: "Dec 2025 — Now",
    role: "Co-founder",
    company: "Skdaddle LLC",
    type: "Software company · Web + Mobile",
    current: true,
    desc: "The company behind Hopechest, ClearReport, and Mutiny, all live on the web, iPhone, and Android, and the upcoming Just Write.",
    tags: ["Co-founder", "Product", "Web", "iOS", "Android"],
  },
  {
    date: "Jan 2025 — Now",
    role: "Senior Software Developer",
    company: "Ag Genius",
    type: "Contract · Ag-tech · Drone + AI",
    current: true,
    desc: "Building the Ag Genius platform — three connected apps (app.ag-genius.com, admin.ag-genius.com, commodities.ag-genius.com) for farmers to schedule drone flyovers, process hyperspectral imagery, and surface AI-driven crop-health insights. Modern Next.js + Supabase + Clerk + Resend + Vercel stack.",
    tags: ["Next.js", "Supabase", "Clerk", "Resend", "Vercel", "Hyperspectral", "Drones", "AI"],
  },
  {
    date: "Jul 2023 — Oct 2025",
    role: "Full Stack Developer",
    company: "Cidi Labs",
    type: "Full-time · Remote · Ed-tech",
    desc: "Shipped across Cidi Labs' LTI product suite for the Canvas LMS in higher education. Lead developer on ObservEd (Node.js backend + React frontend, teacher observation and evaluation). Main contributor on UDOIT (PHP/Symfony backend exposed via REST API to its frontend, accessibility scanning). Team contributor on ReadyGO and TidyUP (same PHP/Symfony + REST architecture, course readiness and cleanup). All four ship as LTI tools inside Canvas.",
    tags: ["PHP", "Symfony", "Node.js", "React", "LTI", "Canvas", "REST APIs", "Accessibility", "Ed-tech"],
  },
  {
    date: "Oct 2022 — Jul 2023",
    role: "Mobile App Product Manager",
    company: "Polynesian Cultural Center",
    type: "Full-time · Hospitality + Tourism tech",
    desc: "Led production of the flagship cultural-attraction app used by 3,000+ guests per day. Managed a $95K development budget. Hired and coordinated UX/UI and engineering teams across the US, Colombia, and India.",
    tags: ["Product Mgmt", "Agile", "Mobile", "International Teams"],
  },
  {
    date: "Mar 2022 — Oct 2022",
    role: "Web Developer",
    company: "Polynesian Cultural Center",
    type: "Part-time · On-site",
    desc: "Design, updates, and maintenance for hukilaumarketplace.com, poundersrestaurant.com, worldfireknife.com, pcclegacy.smugmug.com, and pcc60.com.",
    tags: ["WordPress", "Divi", "Web"],
  },
];

export type FeaturedKind = "hopechest" | "clear" | "mutiny" | "write" | "network" | "ag";

export type Featured = {
  kind: FeaturedKind;
  group: string;
  category: string;
  title: string;
  tagline: string;
  desc: string;
  stack: string[];
  role: string;
  link: string;
  href?: string;
  ios?: string;
  android?: string;
};

export const FEATURED: Featured[] = [
  {
    kind: "network",
    group: "dorado",
    category: "Networking + AI · Enterprise",
    title: "AI Network Management",
    tagline: "An MCP-based AI tool for network and data-center operations.",
    desc: "Enterprise platform I'm leading at Dorado Software. Brings conversational AI and MCP-based automation to network and data-center management — so operators can ask, troubleshoot, and act in natural language instead of digging through dashboards and CLIs.",
    stack: ["AI", "MCP", "Enterprise"],
    role: "Lead developer",
    link: "Dorado Software",
  },
  {
    kind: "clear",
    group: "skdaddle",
    category: "SaaS · B2B Healthcare · Web + Mobile",
    title: "ClearReport",
    tagline: "Incident reporting for California assisted living.",
    desc: "Guides care staff through LIC 624, LIC 624A, and SOC 341 reports on the web or on the phone in their hand. An AI-assisted word check flags opinion and guesswork and suggests factual wording that staff can accept or decline. Deadline tracking, admin review, and a full audit trail come built in.",
    stack: ["AI Review", "Healthcare", "Compliance", "iOS", "Android"],
    role: "Co-founder · Full-stack build",
    link: "useclearreport.com",
    href: "https://www.useclearreport.com",
    ios: "https://apps.apple.com/app/id6822159878",
    android: "https://play.google.com/store/apps/details?id=com.skdaddle.clearreport",
  },
  {
    kind: "ag",
    group: "ag-genius",
    category: "Ag-tech · Drone + AI",
    title: "Ag Genius Platform",
    tagline: "Drone-driven crop intelligence for farmers.",
    desc: "Three connected apps powering the platform: app.ag-genius.com (field operations), admin.ag-genius.com (back office), and commodities.ag-genius.com (markets). Drone flyover scheduling, hyperspectral imaging, and AI-driven crop-health insights — all on a modern stack.",
    stack: ["Next.js", "Supabase", "Clerk", "Resend", "Vercel"],
    role: "Senior developer",
    link: "app.ag-genius.com",
    href: "https://app.ag-genius.com",
  },
  {
    kind: "hopechest",
    group: "skdaddle",
    category: "SaaS · Web + Mobile",
    title: "Hopechest",
    tagline: "Write it alone. Open it together.",
    desc: "A shared journal for couples, families, or just you. One question arrives each day, and every answer stays sealed until everyone has written theirs. Then they all open at once. After 90 days, the opened answers become an album you can keep.",
    stack: ["Next.js", "iOS", "Android", "SaaS"],
    role: "Co-founder · Full-stack build",
    link: "hopechest.app",
    href: "https://hopechest.app",
    ios: "https://apps.apple.com/app/id6805715119",
    android: "https://play.google.com/store/apps/details?id=com.skdaddle.tether",
  },
  {
    kind: "mutiny",
    group: "skdaddle",
    category: "Party game · Web + Mobile",
    title: "Mutiny",
    tagline: "A party game of hidden traitors on the high seas.",
    desc: "Social deduction for 6–16 players in one room. The TV is the ship, and every phone is a secret hand of cards. Mutineers plot at night; by day the crew argues, accuses, and votes someone off the plank. 24 roles, seven play packs, and guests always join free.",
    stack: ["Next.js", "Supabase", "Realtime", "iOS", "Android"],
    role: "Co-founder · Full-stack build",
    link: "mutiny.skdaddle.com",
    href: "https://mutiny.skdaddle.com",
    ios: "https://apps.apple.com/app/id6819818398",
    android: "https://play.google.com/store/apps/details?id=com.skdaddle.mutiny",
  },
  {
    kind: "write",
    group: "skdaddle",
    category: "Ed-tech · Waitlist open",
    title: "Just Write",
    tagline: "A writing gym for your own words.",
    desc: "Five-minute lessons and one longer piece a week that you write yourself, for people who feel AI is making them weaker writers. The core promise: AI never writes, rewrites, or completes your text. Not open yet — the waitlist is.",
    stack: ["Next.js", "TypeScript", "Ed-tech"],
    role: "Co-founder · Full-stack build",
    link: "justwrite.skdaddle.com",
    href: "https://justwrite.skdaddle.com",
  },
];

export type Other = {
  category: string;
  title: string;
  desc: string;
  stack: string[];
  role: string;
  link: string;
  href?: string;
};

export const OTHER: Other[] = [
  {
    category: "Ed-tech · Cidi Labs",
    title: "ObservEd",
    desc: "Teacher observation and evaluation, delivered as an LTI inside the Canvas LMS. Node.js backend with a React frontend — the outlier of the Cidi Labs suite.",
    stack: ["Node.js", "React", "LTI", "Canvas"],
    role: "Lead developer",
    link: "cidilabs.com",
    href: "https://cidilabs.com",
  },
  {
    category: "Ed-tech · Cidi Labs",
    title: "UDOIT",
    desc: "Automated accessibility scanner that audits Canvas course content. PHP/Symfony backend exposed via REST APIs to its dedicated frontend, delivered as an LTI tool in Canvas.",
    stack: ["PHP", "Symfony", "REST", "LTI", "Canvas"],
    role: "Main contributor",
    link: "cidilabs.com",
    href: "https://cidilabs.com",
  },
  {
    category: "Ed-tech · Cidi Labs",
    title: "ReadyGO & TidyUP",
    desc: "Course readiness checks and cleanup tooling for Canvas. Both built on PHP/Symfony backends with REST APIs feeding their frontends; both ship as LTI integrations inside the Canvas LMS.",
    stack: ["PHP", "Symfony", "REST", "LTI", "Canvas"],
    role: "Team contributor",
    link: "cidilabs.com",
    href: "https://cidilabs.com",
  },
  {
    category: "Hospitality + Tourism tech",
    title: "PCC Guest App",
    desc: "Flagship mobile app for the Polynesian Cultural Center used by 3,000+ guests per day. Led a $95K build across teams in three countries.",
    stack: ["Product Mgmt", "iOS", "Android"],
    role: "Product manager",
    link: "Polynesian Cultural Center",
  },
];

export const GAMES: Other[] = [
  {
    category: "Story + strategy · iOS",
    title: "Oar & Omen",
    desc: "A funny game of hard choices after the fall of Troy. Get four officers, forty men, and one ambitious goat home across the Aegean in voyages of about ten minutes.",
    stack: ["Godot", "GDScript", "Ink"],
    role: "In development",
    link: "In development",
  },
  {
    category: "Found-phone mystery · iOS",
    title: "Dead Signal: Rushville",
    desc: "A podcaster vanished during a 14-second, town-wide TV blackout, and you have her phone. Work through the evidence alone or with a friend over SharePlay.",
    stack: ["Swift", "SwiftUI", "SharePlay"],
    role: "In development",
    link: "In development",
  },
  {
    category: "Horde-survival roguelite · iOS",
    title: "Prompt Rot",
    desc: "A one-thumb satire of unchecked AI code slop. Hold the staging server for 12 minutes, draft plain-English upgrades, and survive the Friday 5:00 PM production deploy.",
    stack: ["Godot", "GDScript"],
    role: "In development",
    link: "In development",
  },
];

export type CaseStudy = {
  category: string;
  title: string;
  desc: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    category: "AI platform engineering",
    title: "Autonomous software delivery platform",
    desc: "I designed and built an internal platform where a lead AI agent coordinates a team of specialized agents across building, testing, QA, and deployment. The agents work with the team in Slack, asking for clarification and taking direction as they go, so people stay in control while the work keeps moving.",
  },
  {
    category: "Legacy modernization",
    title: "Modernizing a 30‑year‑old enterprise product",
    desc: "I rebuilt a long-running enterprise software product as a modern application, migrating a codebase with three decades of business logic behind it. The work meant understanding how the old system really behaved, deciding what to carry forward, and delivering a full replacement.",
  },
];

export const HATS: ReadonlyArray<[string, string]> = [
  ["Full-stack development", "Front to back. Whatever the job needs."],
  ["Lead engineer + team lead", "Leading distributed teams across products and time zones."],
  ["Mobile apps", "Three products live on iPhone and Android. Shipped consumer apps used by thousands daily."],
  ["Product management", "Budget, hiring, and roadmap across international teams."],
  ["SaaS operator", "Co-owner of Skdaddle LLC — three live products, more in build."],
  ["AI platform engineering", "LLM and MCP-based systems in production."],
  ["Networking", "Enterprise network management. Becoming deeply fluent."],
  ["Generalist", "New domain? Give me two weeks."],
];
