"use client";

import { useState } from "react";
import {
  BarChart3, Boxes, Building2, CreditCard, FileSignature, FileText, Fingerprint, ImageUp, KeyRound,
  Layers, MapPin, MessagesSquare, ReceiptText, ShieldCheck, ShoppingCart, Smartphone, Sparkles, Store,
  Target, TicketPercent, UserCheck, UsersRound, Wallet, Webhook,
} from "lucide-react";
import CaseDeck from "./CaseDeck";
import type { Mock } from "./ProjectMock";
import ProjectModal from "./ProjectModal";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  /** The first three show on the card; the popup lists all of them. */
  keyFeatures: string[];
  mock: Mock;
};

const LEFT_CHIP = "right-full mr-3 top-[15%]";
const RIGHT_CHIP = "left-full ml-3 bottom-[18%]";

const projects: Project[] = [
  {
    id: "crm",
    title: "Field-Sales & Install CRM",
    category: "Multi-tenant SaaS",
    description:
      "One multi-tenant API behind an admin console, a company portal and a mobile app, taking a sale from the first visit to the signed agreement.",
    techStack: ["Node.js", "Express", "TypeScript", "MongoDB", "Inversify", "Socket.IO", "AWS"],
    keyFeatures: [
      "Dynamic agreements and e-signed PDFs",
      "Inspection and weather-risk reports",
      "Sales analytics and live rep location",
      "Global catalog imports and payment plans",
      "Job-builder drafts with email and SMS review",
      "A security-hardening pass across the API",
    ],
    mock: {
      rgb: "14 165 233", hi: "#bae6fd", ink: "#0369a1",
      app: "Field CRM", appIcon: Target, headline: "From doorstep to signed",
      tiles: [
        { icon: FileSignature, label: "Agreements" },
        { icon: FileText, label: "Inspections" },
        { icon: BarChart3, label: "Analytics" },
        { icon: MapPin, label: "Live reps" },
      ],
      chips: [
        { icon: Smartphone, label: "Mobile", at: LEFT_CHIP },
        { icon: Building2, label: "Portal", at: RIGHT_CHIP },
      ],
    },
  },
  {
    id: "vending",
    title: "Vending Machine Platform",
    category: "Microservices",
    description:
      "A vending-machine backend split into auth, users, stores, products and subscriptions services, for store owners, mechanics, admins and the vending app.",
    techStack: ["Node.js", "Express", "TypeScript", "MongoDB", "Mongoose", "Inversify", "AWS S3"],
    keyFeatures: [
      "Five services, each with its own codebase",
      "Machine slots, stock and expiry-batch tracking",
      "Orders, discounts, coupons and gift cards",
      "Sales reports for store owners and admins",
      "Mechanic sign-in with OTP and PIN",
      "Cash management and maintenance endpoints",
    ],
    mock: {
      rgb: "225 29 72", hi: "#fecdd3", ink: "#be123c",
      app: "Vending", appIcon: Store, headline: "Every machine, in stock",
      tiles: [
        { icon: Boxes, label: "Slots & stock" },
        { icon: ShoppingCart, label: "Orders" },
        { icon: TicketPercent, label: "Discounts" },
        { icon: BarChart3, label: "Reports" },
      ],
      chips: [
        { icon: Layers, label: "5 services", at: LEFT_CHIP },
        { icon: KeyRound, label: "OTP & PIN", at: RIGHT_CHIP },
      ],
    },
  },
  {
    id: "hr",
    title: "HR & Invoicing SaaS",
    category: "Multi-tenant SaaS",
    description:
      "People, projects and client billing for several organizations on one platform, with every organization's data kept apart.",
    techStack: ["NestJS", "Prisma", "PostgreSQL", "React 19", "Tailwind", "TanStack Query", "Socket.IO"],
    keyFeatures: [
      "Per-organization roles and tenant isolation",
      "Invoicing engine with rate cards and per-day ledgers",
      "Super-admin console for tenants and plans",
      "Client invoices with margins and PDF export",
      "CRM bulk import",
      "Project-based group chat",
    ],
    mock: {
      rgb: "124 58 237", hi: "#ddd6fe", ink: "#6d28d9",
      app: "HR & Invoicing", appIcon: UsersRound, headline: "Every company, kept apart",
      tiles: [
        { icon: ShieldCheck, label: "Org roles" },
        { icon: ReceiptText, label: "Invoices" },
        { icon: Wallet, label: "Rate cards" },
        { icon: MessagesSquare, label: "Group chat" },
      ],
      chips: [
        { icon: Layers, label: "Tenants", at: LEFT_CHIP },
        { icon: FileText, label: "PDFs", at: RIGHT_CHIP },
      ],
    },
  },
  {
    id: "promotions",
    title: "Business Promotions Portal",
    category: "Self-serve platform",
    description:
      "A self-serve portal where local businesses create their own promotions, choose a plan and pay online.",
    techStack: ["React", "TypeScript", "Supabase", "Stripe", "Vite", "Cloudflare"],
    keyFeatures: [
      "Stripe checkout, billing portal and webhooks",
      "AI-generated promo designs with moderation",
      "Plan limits and review flows",
      "Built-in image cropper",
    ],
    mock: {
      rgb: "234 88 12", hi: "#fde68a", ink: "#b45309",
      app: "Promotions", appIcon: Store, headline: "Launch your own promo",
      tiles: [
        { icon: Sparkles, label: "AI designs" },
        { icon: ImageUp, label: "Image crop" },
        { icon: CreditCard, label: "Checkout" },
        { icon: UserCheck, label: "Reviews" },
      ],
      chips: [
        { icon: CreditCard, label: "Stripe", at: LEFT_CHIP },
        { icon: Webhook, label: "Webhooks", at: RIGHT_CHIP },
      ],
    },
  },
  {
    id: "auth",
    title: "Auth Service",
    category: "Backend service",
    description:
      "A JWT auth service with layered handlers and services, dependency injection and validated requests.",
    techStack: ["Express", "TypeScript", "Inversify", "Mongoose", "Cloudinary"],
    keyFeatures: ["JWT authentication", "Request validation on input", "Image uploads through Cloudinary"],
    mock: {
      rgb: "16 185 129", hi: "#a7f3d0", ink: "#047857",
      app: "Auth", appIcon: Fingerprint, headline: "Know who's asking",
      tiles: [
        { icon: KeyRound, label: "JWT" },
        { icon: ShieldCheck, label: "Validation" },
        { icon: Layers, label: "Services" },
        { icon: ImageUp, label: "Uploads" },
      ],
      chips: [
        { icon: KeyRound, label: "Tokens", at: LEFT_CHIP },
        { icon: UserCheck, label: "Verified", at: RIGHT_CHIP },
      ],
    },
  },
];

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <section id="projects" className="section">
        <div className="shell">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected work"
              title="Products I've built"
              accent="and shipped"
              description="Most of this is client work in private repositories, so it's described without names or links. Open any card for the features and the stack."
            />
            <Reveal delay={0.2} className="mb-12 shrink-0 md:mb-16">
              <div className="num-index text-right text-[11px] uppercase tracking-[0.2em] text-white/50">
                <span className="grad-text text-4xl font-bold tracking-tight">
                  {String(projects.length).padStart(2, "0")}
                </span>
                <br />
                case studies
              </div>
            </Reveal>
          </div>
          <CaseDeck projects={projects} onOpen={setSelected} />
        </div>
      </section>
      <ProjectModal onClose={() => setSelected(null)} project={selected} />
    </>
  );
}
