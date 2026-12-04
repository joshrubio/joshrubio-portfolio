import type { Locale } from "@/i18n/config"
import { clientEs, durationEs, projectsEs } from "./projects.es"

export const projectCategories = [
    { key: "uxui", label: "UX/UI" },
    { key: "fullstack", label: "Full-stack" },
    { key: "automation", label: "Automation" },
    { key: "branding", label: "Branding" },
    { key: "wordpress", label: "WordPress" },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]["key"];

export interface ProjectImage {
    src: string;
    width: number;
    height: number;
}

export interface Project {
    slug: string;
    title: string;
    subtitle: string;
    /** Title shown on the /work cards */
    workTitle: string;
    /** Small uppercase tag above the title on the /work cards */
    label: string;
    description: string;
    client: string;
    /** Omit when unknown; the /work card hides the row. */
    duration?: string;
    tools: string[];
    /** Stored at /assets/imgs/projects/<slug>/thumbnail.<ext> */
    thumbnail: ProjectImage;
    categories: ProjectCategory[];
}

export const projects: Project[] = [
    {
        slug: "lectr",
        title: "Lectr",
        subtitle: "PDF Reader and Annotator",
        workTitle: "Lectr - PDF Reader and Annotator",
        label: "DESKTOP APP",
        description: "A personal fork of LeedPDF by Rudi K, turned into a reading app: a local library that remembers your page, book view, better margin notes, a reading progress game and a Windows build.",
        client: "Personal Project",
        tools: ["SvelteKit", "TypeScript", "PDF.js", "Electron"],
        thumbnail: { src: "/assets/imgs/projects/lectr/card.webp", width: 1536, height: 864 },
        categories: ["uxui", "fullstack"],
    },
    {
        slug: "leads-almeria",
        title: "Leads Almería",
        subtitle: "Local Sales Tool for a Web Studio",
        workTitle: "Leads Almería - Local Sales Tool",
        label: "AUTOMATION",
        description: "A sales desk for a small web studio: it ranks local businesses by opportunity and says why, plans visits on a map and turns them into proposals and budgets. Designed and built end to end.",
        client: "Tentwright",
        tools: ["Python", "Flask", "SQLite", "Leaflet"],
        thumbnail: { src: "/assets/imgs/projects/leads-almeria/card.webp", width: 1536, height: 864 },
        categories: ["automation", "fullstack"],
    },
    {
        slug: "ekklesias",
        title: "Ekklesias",
        subtitle: "Member Registration for Churches",
        workTitle: "Ekklesias - Member Registration for Churches",
        label: "FULL-STACK",
        description: "A multi-church member registry: people sign up from their phone with an NFC card or QR code and choose each permission, and the team follows up from its own panel. A demo MVP, designed and built end to end.",
        client: "Personal Project",
        duration: "2026",
        tools: ["Next.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
        thumbnail: { src: "/assets/imgs/projects/ekklesias/card.webp", width: 1536, height: 864 },
        categories: ["fullstack", "uxui"]
    },
    {
        slug: "punto-de-vida",
        title: "Punto de Vida",
        subtitle: "Church Website",
        workTitle: "Punto de Vida - Church Website",
        label: "WEB DESIGN & DEV",
        description: "A website in Spanish, English, German and Arabic for an evangelical church in Benahadux, with a countdown to the Sunday service and light and dark themes. Designed and built end to end.",
        client: "Iglesia Punto de Vida",
        duration: "2026",
        tools: ["Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
        thumbnail: { src: "/assets/imgs/projects/punto-de-vida/card.webp", width: 1536, height: 864 },
        categories: ["uxui"]
    },
    {
        slug: "learn-by-doing",
        title: "Learn by Doing",
        subtitle: "Claude Code Learning Plugin",
        workTitle: "Learn by Doing - Claude Code Plugin",
        label: "AI TOOLING",
        description: "A Claude Code plugin that turns every commit Claude makes into short lessons, saved as Markdown and studied later with spaced review and a 3D map of what you know. Designed and built end to end.",
        client: "Personal Project",
        tools: ["Node.js", "MCP", "Claude Code", "Artifacts"],
        thumbnail: { src: "/assets/imgs/projects/learn-by-doing/card.webp", width: 1536, height: 864 },
        categories: ["automation", "fullstack"]
    },
    {
        slug: "lifepoint-church",
        title: "Lifepoint Church",
        subtitle: "From WordPress to a Custom Platform",
        workTitle: "Lifepoint Church - Custom Platform",
        label: "FULL-STACK",
        description: "A church website that grew from a WordPress theme into a four-language platform: a public Next.js site, a content console and a NestJS API, with accessibility, dark mode and Arabic right-to-left support. Built with Oswaldo.",
        client: "Lifepoint Church",
        duration: "2024 - 2026",
        tools: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Tailwind CSS", "Docker"],
        thumbnail: { src: "/assets/imgs/projects/lifepoint-church/thumbnail.webp", width: 1536, height: 864 },
        categories: ["fullstack"]
    },
    {
        slug: "pan-de-vida",
        title: "Pan de Vida",
        subtitle: "Multilingual Outreach Site",
        workTitle: "Pan de Vida - Multilingual Outreach Site",
        label: "WEB DESIGN & DEV",
        description: "A welcoming website in Arabic, Spanish and English for a Christian community, with right-to-left layout, a video library and a contact form that emails the team. Designed and built end to end.",
        client: "Pan de Vida",
        duration: "2025 - 2026",
        tools: ["Next.js", "Tailwind CSS", "Framer Motion", "Resend"],
        thumbnail: { src: "/assets/imgs/projects/pan-de-vida/card.webp", width: 1536, height: 864 },
        categories: ["uxui"]
    },
    {
        slug: "the-new-paper",
        title: "The New Paper",
        subtitle: "Trilingual Local Newspaper",
        workTitle: "The New Paper - Local Newspaper",
        label: "FULL-STACK",
        description: "A local newspaper for Rotterdam with a publishing console, a double opt-in newsletter and email-verified comments. Articles live in git and personal data in Redis. Designed and built end to end.",
        client: "Carmen Zambrano",
        duration: "2026",
        tools: ["Next.js", "TypeScript", "Upstash Redis", "Resend"],
        thumbnail: { src: "/assets/imgs/projects/the-new-paper/card.webp", width: 1536, height: 864 },
        categories: ["fullstack", "uxui"]
    },
    {
        slug: "pressroom",
        title: "Pressroom",
        subtitle: "Press Release Automation",
        workTitle: "Pressroom - Press Release Automation",
        label: "AUTOMATION",
        description: "A markdown-and-git memory that lets Claude Code draft Dutch press releases for an independent journalist and remember every contact and message. A public repository with no contacts in it.",
        client: "Carmen Zambrano",
        tools: ["TypeScript", "Zod", "Claude Code", "Markdown"],
        thumbnail: { src: "/assets/imgs/projects/pressroom/thumbnail.webp", width: 1440, height: 810 },
        categories: ["automation"]
    },
    {
        slug: "siegfried",
        title: "Siegfried",
        subtitle: "Development Control Plane",
        workTitle: "Siegfried - Development Control Plane",
        label: "FULL-STACK & AI",
        description: "A markdown vault with RAG search over Supabase and pgvector, plus a kanban that tracked five satellite apps from idea to launch. Designed and built end to end.",
        client: "Personal Project",
        tools: ["Next.js", "Supabase", "pgvector", "Voyage AI"],
        thumbnail: { src: "/assets/imgs/projects/siegfried/thumbnail.webp", width: 1536, height: 864 },
        categories: ["fullstack", "automation"]
    },
    {
        slug: "teller-framework",
        title: "Teller Framework",
        subtitle: "AI Story Bible for Writers",
        workTitle: "Teller Framework - AI Story Bible",
        label: "AUTOMATION",
        description: "A file-based story bible where markdown nodes declare their own dependencies, so any AI with file access can write consistent, canon-accurate fiction across sessions.",
        client: "Personal Project",
        tools: ["Markdown", "YAML", "Claude Code"],
        thumbnail: { src: "/assets/imgs/projects/teller-framework/thumbnail.webp", width: 1024, height: 576 },
        categories: ["automation"]
    },
    {
        slug: "argus",
        title: "Argus",
        subtitle: "Simulated Operations Console",
        workTitle: "Argus - Operations Console",
        label: "WEB APP",
        description: "A map-first operations dashboard: a seeded simulation of eight assets, a live event feed and a rules engine that explains every recommendation. A Siegfried satellite.",
        client: "Personal Project",
        tools: ["Next.js", "MapLibre", "TypeScript"],
        thumbnail: { src: "/assets/imgs/projects/argus/thumbnail.webp", width: 1536, height: 864 },
        categories: ["fullstack", "uxui"]
    },
    {
        slug: "moods",
        title: "MOODS",
        subtitle: "Social Music Platform (UX/UI)",
        workTitle: "MOODS - Social Music Platform",
        label: "UX/UI",
        description: "A social music platform that allows users to share their moods through playlists and discover new music. Pivot from BeatBoop with a focus on community.",
        client: "Personal Project",
        duration: "5 Weeks",
        tools: ["Figma", "React", "Spotify API"],
        thumbnail: { src: "/assets/imgs/projects/moods/thumbnail.webp", width: 1024, height: 717 },
        categories: ["uxui"]
    },
    {
        slug: "athena",
        title: "Athena",
        subtitle: "Drone Swarm Mission Planner",
        workTitle: "Athena - Mission Planner",
        label: "WEB APP",
        description: "Draw an area on a real map and get a boustrophedon coverage plan split across a fleet, with a kinematic playback of the swarm. A Siegfried satellite.",
        client: "Personal Project",
        tools: ["Next.js", "MapLibre", "Turf.js"],
        thumbnail: { src: "/assets/imgs/projects/athena/thumbnail.webp", width: 1536, height: 864 },
        categories: ["fullstack", "uxui"]
    },
    {
        slug: "take-away",
        title: "Take Away",
        subtitle: "Food Delivery App (UX/UI)",
        workTitle: "Take Away - Food Delivery App",
        label: "UX/UI",
        description: "A food delivery app developed to meet the needs of both clients and restaurants combining beauty and simplicity. MVP developed in 5 weeks.",
        client: "No-country",
        duration: "5 Weeks",
        tools: ["Figma", "ShadCN"],
        thumbnail: { src: "/assets/imgs/projects/take-away/thumbnail.webp", width: 1024, height: 477 },
        categories: ["uxui"]
    },
    {
        slug: "themis",
        title: "Themis",
        subtitle: "Compliance Findings Viewer",
        workTitle: "Themis - Compliance Findings",
        label: "AI INTERFACE",
        description: "LLM-generated NIST SP 800-171 findings on infrastructure-as-code, shown as a scanner-style log with detail pages and a live paste-and-scan. A Siegfried satellite.",
        client: "Personal Project",
        tools: ["Next.js", "Groq", "TypeScript"],
        thumbnail: { src: "/assets/imgs/projects/themis/thumbnail.webp", width: 1536, height: 864 },
        categories: ["fullstack", "uxui"]
    },
    {
        slug: "siren",
        title: "Siren",
        subtitle: "Acoustic Classification Viewer",
        workTitle: "Siren - Acoustic Classifier Viewer",
        label: "ML INTERFACE",
        description: "An interpretation layer over a real vessel-noise classifier: spectrograms, per-class confidence and an honest page on where the model fails. A Siegfried satellite.",
        client: "Personal Project",
        tools: ["Next.js", "Python", "scikit-learn", "librosa"],
        thumbnail: { src: "/assets/imgs/projects/siren/thumbnail.webp", width: 1536, height: 864 },
        categories: ["fullstack", "uxui"]
    },
    {
        slug: "janus",
        title: "Janus",
        subtitle: "Developer Platform Portal",
        workTitle: "Janus - Developer Platform",
        label: "FULL-STACK & AI",
        description: "A self-service developer portal in miniature: service catalog, simulated provisioning, pipelines and a RAG assistant over its own docs. A Siegfried satellite.",
        client: "Personal Project",
        tools: ["Next.js", "Voyage AI", "Groq", "shadcn/ui"],
        thumbnail: { src: "/assets/imgs/projects/janus/thumbnail.webp", width: 1536, height: 864 },
        categories: ["fullstack"]
    },
    {
        slug: "conquest-brain",
        title: "Conquest Brain",
        subtitle: "YouTube Production Pipeline",
        workTitle: "Conquest Brain - Content Automation",
        label: "AUTOMATION",
        description: "A documented 12-stage workflow with Python tooling and a local dashboard that takes a documentary YouTube episode from idea to 4K master. Designed and built end to end.",
        client: "Personal Project",
        tools: ["Python", "FFmpeg", "Whisper", "LLM tooling"],
        thumbnail: { src: "/assets/imgs/projects/conquest-brain/thumbnail.webp", width: 1024, height: 576 },
        categories: ["automation"]
    },
    {
        slug: "the-long-run",
        title: "The Long Run",
        subtitle: "Brand Identity",
        workTitle: "The Long Run - Brand Identity",
        label: "BRANDING",
        description: "Brand identity for a pet nutrition brand: logo family, color and type system, packaging, social, apparel and a 30-template email system built on one promise, More Days Together.",
        client: "Proventheory",
        tools: ["Brand identity", "Packaging", "Email design"],
        thumbnail: { src: "/assets/imgs/projects/the-long-run/thumbnail.webp", width: 1440, height: 810 },
        categories: ["branding"]
    },
    {
        slug: "rx-library",
        title: "RX Library",
        subtitle: "Telehealth Platform",
        workTitle: "RX Library - Telehealth Platform",
        label: "WEB APP",
        description: "A white-label, multi-tenant telehealth platform built on FHIR: patient app, operator console and clinical portal in one Next.js application. I worked on the frontend and the business logic.",
        client: "Proventheory",
        tools: ["Next.js", "TypeScript", "Medplum (FHIR)", "Playwright", "Terraform"],
        thumbnail: { src: "/assets/imgs/projects/rx-library/card.webp", width: 1536, height: 864 },
        categories: ["fullstack"]
    },
    {
        slug: "rxlibrary-homepage",
        title: "RX Library Website",
        subtitle: "Interactive Marketing Website",
        workTitle: "RX Library - Interactive Marketing Website",
        label: "WEB DESIGN & DEV",
        description: "The marketing website of the RX Library telehealth platform: a 3D-led narrative, a modular product story and interactive role previews. Designed and developed end to end.",
        client: "RX Library",
        tools: ["Next.js", "Tailwind CSS", "Three.js", "Vercel"],
        thumbnail: { src: "/assets/imgs/projects/rxlibrary-homepage/thumbnail.webp", width: 1440, height: 810 },
        categories: ["fullstack"]
    },
    {
        slug: "pharmacy-time",
        title: "PharmacyTime",
        subtitle: "WooCommerce Pharmacy Website",
        workTitle: "PharmacyTime - Pharmacy Website",
        label: "WORDPRESS",
        description: "A custom WordPress theme and WooCommerce store for a pharmacy brand, with a Python pipeline that syncs the catalog from Airtable. Designed and developed end to end.",
        client: "Proventheory",
        tools: ["WordPress", "WooCommerce", "PHP", "Python", "Airtable"],
        thumbnail: { src: "/assets/imgs/projects/pharmacy-time/card.webp", width: 1536, height: 864 },
        categories: ["wordpress"]
    },
    {
        slug: "heytides",
        title: "HeyTides",
        subtitle: "Peptide Pharmacy Website",
        workTitle: "HeyTides - Peptide Pharmacy Website",
        label: "WORDPRESS",
        description: "A website for a modern compounding and peptide-focused pharmacy: custom WordPress theme, WooCommerce store and an Airtable-driven catalog. Designed and developed end to end.",
        client: "Proventheory",
        tools: ["WordPress", "WooCommerce", "PHP", "Python", "Airtable"],
        thumbnail: { src: "/assets/imgs/projects/heytides/card.webp", width: 1536, height: 864 },
        categories: ["wordpress"]
    },
    {
        slug: "mesa360",
        title: "Mesa360",
        subtitle: "POS System (UX/UI)",
        workTitle: "Mesa360 - POS System",
        label: "UX/UI",
        description: "A comprehensive Point of Sale system designed to streamline restaurant management. Features inventory tracking, staff management, and real-time analytics.",
        client: "Personal Project",
        duration: "Ongoing",
        tools: ["Figma"],
        thumbnail: { src: "/assets/imgs/projects/mesa360/thumbnail.webp", width: 1024, height: 585 },
        categories: ["uxui"]
    },
    {
        slug: "teller",
        title: "Teller",
        subtitle: "AI Writing Assistant (UX/UI)",
        workTitle: "Teller - AI Writing Assistant",
        label: "UX/UI",
        description: "AI-powered writing assistant that helps users improve their writing style and tone. Features smart feedback, unified workspace, and visual plotting.",
        client: "Personal Project",
        duration: "4 Weeks",
        tools: ["Figma", "React", "OpenAI API"],
        thumbnail: { src: "/assets/imgs/projects/teller/thumbnail.webp", width: 1024, height: 560 },
        categories: ["uxui"]
    },
    {
        slug: "the-sower-store",
        title: "The Sower Store",
        subtitle: "MERN Ecommerce Platform",
        workTitle: "The Sower Store",
        label: "E-COMMERCE",
        description: "A full-stack e-commerce platform built with the MERN stack, featuring a custom admin dashboard, payment integration, and responsive design.",
        client: "Personal Project",
        duration: "6 Weeks",
        tools: ["React", "Node.js", "MongoDB"],
        thumbnail: { src: "/assets/imgs/projects/the-sower-store/thumbnail.webp", width: 2368, height: 1728 },
        categories: ["fullstack"]
    },
    {
        slug: "wissen",
        title: "Wissen",
        subtitle: "E-learning Platform",
        workTitle: "Wissen - Learning Platform",
        label: "E-LEARNING",
        description: "An online learning platform designed to provide a seamless educational experience for students and instructors. Features course management and progress tracking.",
        client: "Personal Project",
        duration: "4 Weeks",
        tools: ["React", "Tailwind CSS"],
        thumbnail: { src: "/assets/imgs/projects/wissen/thumbnail.webp", width: 1024, height: 747 },
        categories: ["fullstack"]
    },
    {
        slug: "thinkboard",
        title: "Thinkboard",
        subtitle: "MERN Notes App",
        workTitle: "Thinkboard - Notes App",
        label: "WEB APP",
        description: "A full-stack notes application built with the MERN stack featuring CRUD operations, rate limiting, and responsive design.",
        client: "Personal Project",
        duration: "3 Weeks",
        tools: ["MongoDB", "Express", "React", "Node"],
        thumbnail: { src: "/assets/imgs/projects/thinkboard/thumbnail.webp", width: 1024, height: 535 },
        categories: ["fullstack"]
    },
    {
        slug: "carmen-zambrano",
        title: "Carmen Zambrano",
        subtitle: "Journalist Portfolio",
        workTitle: "Carmen Zambrano - Journalist Portfolio",
        label: "WEB DESIGN & DEV",
        description: "A trilingual portfolio for a journalist with over 30 years of experience, rebuilt from WordPress into a static Next.js site with motion and dark and light themes. Designed and developed end to end.",
        client: "Carmen Zambrano",
        tools: ["Next.js", "Framer Motion", "GSAP", "Vercel"],
        thumbnail: { src: "/assets/imgs/projects/carmen-zambrano/card.webp", width: 1536, height: 864 },
        categories: ["fullstack", "uxui"]
    }
];

/** The project with its card text in the given language (case-study pages are English only). */
export function localizeProject(project: Project, lang: Locale): Project {
    if (lang === "en") return project
    const text = projectsEs[project.slug]
    return {
        ...project,
        ...(text ?? {}),
        client: clientEs(project.client),
        duration: project.duration ? durationEs(project.duration) : undefined
    }
}
