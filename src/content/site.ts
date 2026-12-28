// Single source for the site's facts. Every claim here is fact-checked against code or the owner's statements;
// do not add metrics, users or customers. Work items keep a stable index number across the home page and case studies.

export const EMAIL = "dheerajshrivastav08@gmail.com";
export const CALL_URL = "https://cal.com/dheeraj-shrivastav/30min";
export const RESUME_URL = "/resume/Dheeraj-Shrivastav-Resume.pdf";
export const WEB3_RESUME_URL = "/resume/Dheeraj-Shrivastav-Resume-Web3.pdf";

export const profiles = [
    { label: "GitHub", href: "https://github.com/DheerajShrivastav" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dheerajshrivastav/" },
    { label: "X", href: "https://x.com/Dheeraj_08_" },
];

export interface WorkLink {
    label: string;
    href: string;
}

export interface WorkItem {
    no: string;
    slug: string;
    name: string;
    headline: string;
    context: string;
    /** Third-party result, set in ink ahead of the grey context so it is not lost in it */
    award?: string;
    description: string;
    challenge?: string;
    solution?: string;
    contributions?: WorkLink[];
    tech: string[];
    caseStudy?: string;
    links: WorkLink[];
}

// Kept sorted by `no` below, so the order on the page is the numbering: work, the voice agent, own products, open source, then earlier builds.
const workItems: WorkItem[] = [
    {
        no: "01",
        slug: "lab-operations",
        name: "Lab operations platform",
        headline: "One flow from a hospital's order to a clinician-approved report",
        context: "At work · team platform · in production · private code",
        description:
            "The internal platform a diagnostics company runs on, tracking every case from test request to released report. I led the report pipeline, the clinician's review workspace and the partner-lab portal. On my own I built the order parser and the notification system: email and WhatsApp updates with signed delivery webhooks, retries with backoff and no duplicate sends (87 tests).",
        challenge:
            "Reports moved between two applications through about three manual hand-offs, updates to doctors went out by hand, and hospital orders arrived as messy WhatsApp text that staff retyped field by field.",
        solution:
            "One pipeline from lab upload to approved report, automatic and logged updates, and AI in one bounded place: a model copies fields out of the order, and code checks every value before a person saves it.",
        tech: ["TypeScript", "Next.js", "PostgreSQL", "Prisma", "Jest", "Azure", "LLMs"],
        links: [],
    },
    {
        no: "03",
        slug: "dappdrop",
        name: "DappDrop",
        headline: "Web3 quest campaigns with the reward locked in escrow first",
        context: "Founder · public beta on testnet",
        description:
            "My own product, in public beta on Sepolia testnet. A campaign can't open until its reward is in place, and escrowed ERC-20/721/1155 rewards settle via Merkle proofs after it ends. Built with AI coding agents behind a gate I set up: 291 unit + 29 invariant tests and Slither/Aderyn static analysis.",
        challenge:
            "ERC-20 escrow is one shared balance across campaigns, so a late claim on an already-swept campaign could be paid out of another campaign's funds.",
        solution:
            "An escrow-solvency invariant test caught it before launch, not manual review. Claims now revert once a campaign is swept, with a regression test.",
        tech: ["Solidity", "Foundry", "EIP-712", "Merkle proofs", "Next.js", "PostgreSQL", "The Graph", "SIWE"],
        caseStudy: "/projects/dappdrop",
        links: [
            { label: "Contracts", href: "https://github.com/DheerajShrivastav/Dapp-Drop-Smart-Contract" },
            { label: "Live app (testnet)", href: "https://dapp-drop.dheerajshrivastav.me/" },
        ],
    },
    {
        no: "04",
        slug: "personal-ai-os",
        name: "Personal AI OS",
        headline: "Agents research and draft; nothing goes out without my approval",
        context: "Own project · runs locally · private code",
        description:
            "My own project, running on my Mac. One assistant hands research and writing to specialist agents, and anything that would go out (drafts, edits, form answers) waits for my review. It never sends or submits anything itself. Designed and directed by me, built with Claude Code; 394 unit and 123 integration tests.",
        challenge:
            "Agent runs span many steps and outside services, so a restart must not lose or repeat a step, and the model must not make facts up.",
        solution:
            "A Postgres-backed workflow runner saves every step, with retries, leases and resume after a restart. Research claims must cite a page the agent actually opened, and résumé rewrites that add a new number or technology are reverted.",
        tech: ["TypeScript", "Next.js", "PostgreSQL", "Prisma", "Claude Agent SDK", "Zod", "Vitest", "Testcontainers"],
        links: [],
    },
    {
        no: "05",
        slug: "jam-nodes",
        name: "jam-nodes",
        headline: "Open-source workflow-automation framework (wespreadjam, 200+ stars)",
        context: "Open source · 5 contributions merged",
        description: "Merged contributions to an external TypeScript framework, with tests.",
        contributions: [
            { label: "Dev.to integration (create, update, and list articles), shipped with 27 tests", href: "https://github.com/wespreadjam/jam-nodes/commit/d5137d8" },
            { label: "WordPress integration with blog publishing support", href: "https://github.com/wespreadjam/jam-nodes/commit/6269fc7" },
            { label: "webhookTriggerNode for receiving incoming HTTP webhooks, with tests", href: "https://github.com/wespreadjam/jam-nodes/pull/48" },
            { label: "rateLimiterNode with fixed-window and sliding-window strategies", href: "https://github.com/wespreadjam/jam-nodes/pull/49" },
            { label: "DataForSEO extended operations (backlinks, SERP, people-also-ask)", href: "https://github.com/wespreadjam/jam-nodes/pull/51" },
        ],
        tech: ["TypeScript", "Zod"],
        links: [{ label: "Repository", href: "https://github.com/wespreadjam/jam-nodes" }],
    },
    {
        no: "02",
        slug: "voice-agent",
        name: "Real-time voice agent",
        headline: "In production for patients and doctors; 65% less physician intervention",
        context: "At work · co-built · in production · private code",
        description:
            "Holds live voice conversations with patients and doctors and helps with their daily workflow: self-assessments, answers from a curated dataset, and personalized reports that doctors approve. Works in any language Gemini Live supports, switching mid-conversation.",
        challenge: "A voice agent feels broken if it pauses, and in healthcare a fluent made-up answer is worse than none.",
        solution:
            "Native speech-to-speech on Gemini Live (no separate STT/TTS hops) for live conversation, strict rules that keep answers inside a curated dataset, and a token-efficient harness. Manual physician intervention dropped 65%.",
        tech: ["Gemini Live", "Node.js", "TypeScript", "WebSockets", "Azure"],
        caseStudy: "/projects/voice-agent",
        links: [],
    },
    {
        no: "07",
        slug: "aws-deploy-ai",
        name: "AWS Deploy AI",
        headline: "Natural-language AWS deployments",
        context: "Solo",
        description:
            "An MCP server and Next.js app: connect a GitHub repo, describe what you want in plain English, and it gets deployed to AWS.",
        challenge: "Turning a vague plain-English request into a concrete, working AWS deployment for an arbitrary repository.",
        solution:
            "MCP tools (analyze_repository, deploy_from_github) let AWS Bedrock (Claude) plan the deployment; the server provisions S3 + CloudFront or Lambda and reports status.",
        tech: ["TypeScript", "MCP", "AWS Bedrock", "S3", "CloudFront", "Lambda", "Next.js"],
        links: [{ label: "Code", href: "https://github.com/DheerajShrivastav/aws-deploy-ai" }],
    },
    {
        no: "06",
        slug: "latch",
        name: "Latch",
        headline: "Real-time multiplayer browser game; won Shapecraft (Shape L2 × Alchemy)",
        context: "Shape L2 × Alchemy · team of 4",
        award: "Won the Shapecraft hackathon",
        description: "A team game where players explore, chat, and fight in shared scenes. My part was the real-time multiplayer layer.",
        challenge: "Keeping player movement, combat, and health consistent across every connected browser in real time.",
        solution:
            "Clients emit movement at fixed intervals over Socket.io; the server resolves attacks, tracks health, and broadcasts animation state to the scene.",
        tech: ["Phaser 3", "Socket.io", "Express", "PostgreSQL"],
        links: [
            { label: "My commits", href: "https://github.com/DheerajShrivastav/latch/commits?author=DheerajShrivastav" },
            { label: "Live demo", href: "https://latch.netlify.app/" },
        ],
    },
    {
        no: "08",
        slug: "event-horizon",
        name: "Event Horizon",
        headline: "AI-assisted grant platform",
        context: "Hackathon · team of 3",
        description:
            "Base hackathon project; I wrote 32 of ~50 commits. Uses AI to score grant proposals and pays approved ones on-chain.",
        challenge: "Reviewing many grant proposals consistently and paying the approved ones without manual back-and-forth.",
        solution:
            "A Groq-hosted LLM scores proposals; a GrantDistribution contract with Foundry unit tests pays the approved ones.",
        tech: ["Solidity", "Foundry", "Base", "Groq", "TypeScript", "PostgreSQL"],
        links: [{ label: "Code", href: "https://github.com/DheerajShrivastav/decentralized-grant-program-dapp" }],
    },
];

export const work: WorkItem[] = [...workItems].sort((a, b) => a.no.localeCompare(b.no));

// Third-party recognition, each one checkable. Shown as one strip under the hero and as one line on the résumé.
export const recognition: { title: string; detail: string; href?: string }[] = [
    { title: "Humanity Protocol developer grant", detail: "Awarded to build DappDrop", href: "/projects/dappdrop" },
    { title: "Hackathon winner: Shapecraft", detail: "Shape L2 × Alchemy, with Latch", href: "/#work-06" },
    { title: "Ethereum.org writers' cohort", detail: "Member" },
];

export interface Role {
    role: string;
    company: string;
    period: string;
    summary: string;
    /** Work entries (by number) that already tell this role's story; shown as links instead of repeated bullets */
    work?: string[];
    highlights?: string[];
    stack: string[];
    current?: boolean;
}

export const experience: Role[] = [
    {
        role: "Product Developer",
        company: "Seragen Biotherapeutics",
        period: "Jun 2026 – Present",
        summary: "I build core parts of the lab-operations platform a diagnostics company runs on, from a hospital's test order to a clinician-approved report. I learn how each team actually works, replace manual hand-offs with tested automation, and use AI only where a step needs language understanding.",
        work: ["01", "02"],
        stack: ["TypeScript", "Next.js", "PostgreSQL", "Prisma", "Jest", "Azure", "Gemini Live"],
        current: true,
    },
    {
        role: "Founder",
        company: "DappDrop",
        period: "Jul 2025 – Present",
        summary: "My own product: Web3 quest campaigns with the reward locked in escrow first. In public beta on Sepolia testnet and backed by a developer grant from Humanity Protocol.",
        work: ["03"],
        stack: ["Solidity", "Foundry", "EIP-712", "Merkle proofs", "Next.js", "PostgreSQL", "The Graph"],
    },
    {
        role: "Software Engineer Intern",
        company: "Scalefull Technologies",
        period: "Feb 2026 – May 2026",
        summary: "Backend engineering on core microservices.",
        highlights: [
            "Improved backend performance by ~25% with caching layers and REST API refactors.",
            "Designed and migrated PostgreSQL schemas to speed up queries on high-concurrency read paths.",
            "Raised test coverage on core microservices to ~90% and standardized API docs with Swagger/OpenAPI.",
        ],
        stack: ["Node.js", "TypeScript", "NestJS", "PostgreSQL", "Swagger"],
    },
    {
        role: "Freelance Software Developer",
        company: "Self-employed",
        period: "Oct 2023 – Sep 2025",
        summary: "Web apps and APIs for clients, end to end from build to deploy.",
        highlights: [
            "Built and deployed ~10 web applications for clients, used by an estimated ~500 people.",
            "Roughly halved API response times with Redis caching and query optimization in Express/Prisma services.",
            "Set up Docker-based CI/CD with GitHub Actions, replacing manual deploys.",
        ],
        stack: ["React", "Next.js", "Node.js", "Express", "Prisma", "PostgreSQL", "Redis", "Docker"],
    },
];

export const education = [
    {
        degree: "B.Tech, Computer Science and Engineering (AI & ML)",
        school: "Deogiri Institute of Engineering and Management Studies (DIEMS), Maharashtra",
    },
    {
        degree: "Diploma, Computer Science and Engineering",
        school: "MGM Polytechnic, Maharashtra",
    },
];

export const skills: { label: string; items: string[] }[] = [
    { label: "Backend", items: ["TypeScript", "Node.js", "NestJS", "Express", "Bun", "REST", "Socket.io", "Prisma", "PostgreSQL", "Redis", "OAuth", "SIWE"] },
    { label: "AI", items: ["Gemini Live (native audio)", "Claude", "AWS Bedrock", "Groq", "MCP", "Voice agents", "Guardrails"] },
    { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
    { label: "Infra", items: ["Docker", "GitHub Actions", "AWS (S3, CloudFront, Lambda, Bedrock)", "Azure", "Linux", "Vercel"] },
    { label: "Web3", items: ["Solidity", "Foundry", "ethers.js", "viem", "EIP-712", "Merkle proofs", "The Graph"] },
];
