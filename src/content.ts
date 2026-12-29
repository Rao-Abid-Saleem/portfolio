export const profile = {
  name: "Rao Abid Saleem",
  role: "Full-stack developer",
  company: "Preesoft",
  city: "Lahore",
  email: "raoabidsaleem000@gmail.com",
  github: "https://github.com/Rao-Abid-Saleem",
  linkedin: "https://www.linkedin.com/in/rao-abid-saleem-9848b927a/",
};

export const nav = [
  { label: "Work", id: "work" },
  { label: "Services", id: "services" },
  { label: "Stack", id: "stack" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export const marquee = [
  "TypeScript", "Node.js", "NestJS", "Express", "React", "PostgreSQL", "Prisma",
  "MongoDB", "Socket.IO", "Stripe", "Tailwind CSS", "TanStack Query", "Docker", "AWS",
];

export const projects = [
  {
    title: "Field-sales & install CRM",
    summary:
      "One multi-tenant API behind an admin console, a company portal and a mobile app.",
    built: [
      "Dynamic agreements and e-signed PDFs",
      "Inspection and weather-risk reports",
      "Global catalog imports and payment plans",
      "Sales analytics and live rep location",
      "A security-hardening pass across the API",
    ],
    stack: ["Node.js", "Express", "TypeScript", "Inversify", "MongoDB", "Socket.IO", "AWS"],
  },
  {
    title: "HR & invoicing SaaS",
    summary:
      "People, projects and client billing for several organizations, each kept apart from the others.",
    built: [
      "Per-organization roles and tenant isolation",
      "Super-admin console for tenants and plans",
      "Invoicing engine with rate cards and per-day ledgers",
      "Client invoices with margins and PDF export",
      "Project-based group chat",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "React 19", "Tailwind", "TanStack Query", "Socket.IO"],
  },
  {
    title: "Business promotions portal",
    summary: "A self-serve portal where local businesses create and pay for their own promotions.",
    built: [
      "Stripe checkout, billing portal and webhooks",
      "Plan limits and review flows",
      "AI-generated promo designs with moderation",
      "Image cropper",
    ],
    stack: ["React", "TypeScript", "Vite", "Supabase", "Stripe", "Cloudflare"],
  },
  {
    title: "Auth service",
    summary: "A JWT auth service with layered handlers and services.",
    built: ["Request validation", "Image uploads", "Dependency injection throughout"],
    stack: ["Express", "TypeScript", "Inversify", "Mongoose", "Cloudinary"],
  },
];

export const services = [
  {
    title: "Multi-tenant SaaS",
    body: "Org-scoped data, role-based access, invites, subscription plans and super-admin consoles.",
  },
  {
    title: "Billing & invoicing",
    body: "Stripe checkout, billing portal and webhooks, rate cards, and per-line invoice PDFs.",
  },
  {
    title: "Documents & reports",
    body: "Dynamic agreements, consent forms, inspection reports, and e-signed PDFs stored in S3.",
  },
  {
    title: "Realtime & dashboards",
    body: "Socket.IO chat, live location, and analytics endpoints that feed manager dashboards.",
  },
];

export const stack = [
  { group: "Languages", items: ["TypeScript", "JavaScript"] },
  { group: "Backend", items: ["Node.js", "Express", "NestJS", "Inversify", "REST APIs", "Swagger"] },
  { group: "Frontend", items: ["React", "Vite", "Tailwind CSS", "Material UI", "TanStack Query", "Zustand"] },
  { group: "Data", items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma", "Supabase"] },
  { group: "Realtime", items: ["Socket.IO", "Firebase Cloud Messaging"] },
  { group: "Payments & documents", items: ["Stripe", "Puppeteer", "PDF generation", "Email and SMS"] },
  { group: "Cloud & DevOps", items: ["AWS S3", "AWS ECS", "Docker", "GitHub Actions", "Cloudflare"] },
  { group: "Testing", items: ["Jest", "Playwright", "Postman"] },
];

export const process = [
  { title: "Model", body: "Mongoose or Prisma schemas, with migrations and indexes planned from the start." },
  { title: "API", body: "Express or NestJS modules with guards, input validation and clear error responses." },
  { title: "Interface", body: "React screens with loading, empty and error states handled." },
  { title: "Realtime", body: "Socket.IO for chat, unread counts and live updates, where the product needs it." },
  { title: "Ship", body: "Docker images through GitHub Actions to AWS ECS." },
];
