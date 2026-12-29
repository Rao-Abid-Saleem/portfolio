"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { Cloud, Code2, Database, Radio } from "lucide-react";
import type { IconComponent } from "./ui/types";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const IconCloud = dynamic(() => import("./IconCloud"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[320px] w-full items-center justify-center">
      <div className="h-64 w-64 animate-pulse rounded-full bg-white/[0.04]" />
    </div>
  ),
});

// simple-icons slugs rendered inside the rotating globe
const slugs = [
  "typescript", "javascript", "nodedotjs", "express", "nestjs", "swagger", "react",
  "vite", "tailwindcss", "mui", "reactquery", "mongodb", "mongoose", "postgresql",
  "prisma", "supabase", "socketdotio", "firebase", "stripe", "puppeteer", "docker",
  "githubactions", "cloudflare", "jest", "postman", "git", "github",
];

type Group = {
  id: string;
  label: string;
  icon: IconComponent;
  blurb: string;
  skills: { name: string; use: string }[];
};

const GROUPS: Group[] = [
  {
    id: "backend",
    label: "Backend",
    icon: Database,
    blurb: "APIs that validate their input and fail clearly.",
    skills: [
      { name: "Node.js / Express", use: "REST APIs with Inversify" },
      { name: "NestJS", use: "Modules, guards, DTOs" },
      { name: "PostgreSQL / Prisma", use: "Schemas and migrations" },
      { name: "MongoDB / Mongoose", use: "Document models" },
      { name: "Swagger", use: "API docs" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: Code2,
    blurb: "Interfaces with loading, empty and error states handled.",
    skills: [
      { name: "React / Vite", use: "Dashboards and portals" },
      { name: "TypeScript", use: "Front to back" },
      { name: "Tailwind CSS / Material UI", use: "Styling" },
      { name: "TanStack Query", use: "Server data" },
      { name: "Zustand", use: "Client state" },
    ],
  },
  {
    id: "realtime",
    label: "Realtime & Payments",
    icon: Radio,
    blurb: "The parts of a product that have to be right the moment they happen.",
    skills: [
      { name: "Socket.IO", use: "Chat and live updates" },
      { name: "Firebase", use: "Push notifications" },
      { name: "Stripe", use: "Checkout and webhooks" },
      { name: "Puppeteer", use: "PDF generation" },
      { name: "Supabase", use: "Edge functions" },
    ],
  },
  {
    id: "infra",
    label: "Infra & Testing",
    icon: Cloud,
    blurb: "Shipping it, and checking that it keeps working.",
    skills: [
      { name: "Docker", use: "Images" },
      { name: "GitHub Actions", use: "Delivery pipeline" },
      { name: "AWS ECS / S3", use: "Hosting and storage" },
      { name: "Cloudflare", use: "Where a project uses it" },
      { name: "Jest / Playwright / Postman", use: "Testing" },
    ],
  },
];

export default function SkillsSection() {
  const [active, setActive] = useState(GROUPS[0].id);
  const group = GROUPS.find((g) => g.id === active) ?? GROUPS[0];

  return (
    <section id="skills" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Toolbox"
          title="The stack I reach for,"
          accent="and what I use it for"
          description="Mostly TypeScript, front to back. Pick an area to see what I use and why."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* ── Rotating icon globe ── */}
          <Reveal direction="right" className="order-2 lg:order-1">
            <div className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-[80px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(34,211,238,0.3), rgba(139,92,246,0.22) 48%, transparent 72%)",
                }}
              />
              {/* Orbit rings */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[8%] rounded-full border border-white/[0.06]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-[20%] rounded-full border border-dashed border-white/[0.05]"
              />

              <div className="relative flex aspect-square w-full items-center justify-center">
                <IconCloud iconSlugs={slugs} />
              </div>
            </div>
          </Reveal>

          {/* ── Discipline panel ── */}
          <div className="order-1 lg:order-2">
            {/* Tabs */}
            <Reveal>
              <div className="mb-7 flex flex-wrap gap-2">
                {GROUPS.map((g) => {
                  const Icon = g.icon;
                  const isActive = g.id === active;
                  return (
                    <button
                      key={g.id}
                      onClick={() => setActive(g.id)}
                      className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                        isActive ? "text-[#04111a]" : "text-white/55 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skill-tab"
                          className="absolute inset-0 rounded-full"
                          style={{ background: "var(--flow)" }}
                          transition={{ type: "spring", stiffness: 340, damping: 30 }}
                        />
                      )}
                      {!isActive && (
                        <span className="absolute inset-0 rounded-full border border-white/[0.09] bg-white/[0.03]" />
                      )}
                      <Icon size={14} className="relative z-10" />
                      <span className="relative z-10">{g.label}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card p-6 md:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={group.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="lede mb-7 text-[15px]">{group.blurb}</p>

                    <ul className="space-y-5">
                      {group.skills.map((s, i) => (
                        <li key={s.name}>
                          <div className="mb-2 flex items-baseline justify-between gap-4">
                            <span className="text-[14px] font-medium text-white/85">
                              {s.name}
                            </span>
                            <span className="num-index text-right text-[11px] text-white/55">
                              {s.use}
                            </span>
                          </div>
                          <div className="h-px overflow-hidden rounded-full bg-white/[0.07]">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ background: "var(--flow)" }}
                              initial={{ width: 0 }}
                              animate={{ width: "100%" }}
                              transition={{
                                duration: 0.9,
                                delay: 0.1 + i * 0.07,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
