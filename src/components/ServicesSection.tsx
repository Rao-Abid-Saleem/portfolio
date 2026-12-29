"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Blocks, CreditCard, FileText, Gauge, Layers, Radio, Server, ShieldCheck,
} from "lucide-react";
import type { IconComponent } from "./ui/types";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";
import { RevealGroup, staggerChild } from "./ui/Reveal";

type Service = {
  icon: IconComponent;
  title: string;
  body: string;
  tags: string[];
  /** Grid span on lg — drives the asymmetric bento rhythm. */
  span: string;
  featured?: boolean;
};

const SERVICES: Service[] = [
  {
    icon: Blocks,
    title: "Multi-tenant SaaS platforms",
    body:
      "Org-scoped data, role-based access, invites, subscription plans and super-admin consoles. Tenancy comes from the token, never from the client.",
    tags: ["NestJS", "Express", "PostgreSQL", "MongoDB", "RBAC"],
    span: "lg:col-span-3 lg:row-span-2",
    featured: true,
  },
  {
    icon: CreditCard,
    title: "Billing & invoicing",
    body: "Stripe checkout, billing portal and webhooks, rate cards, and per-line invoice PDFs.",
    tags: ["Stripe", "Webhooks", "PDF"],
    span: "lg:col-span-3",
  },
  {
    icon: FileText,
    title: "Documents & reports",
    body: "Dynamic agreements, consent forms, inspection reports, and e-signed PDFs stored in S3.",
    tags: ["Puppeteer", "AWS S3"],
    span: "lg:col-span-3",
  },
  {
    icon: Radio,
    title: "Realtime & dashboards",
    body: "Socket.IO chat, live location, and analytics endpoints that feed manager dashboards.",
    tags: ["Socket.IO", "Firebase"],
    span: "lg:col-span-2",
  },
  {
    icon: Server,
    title: "APIs & backends",
    body: "Modules, guards, input validation and clear error responses, documented with Swagger.",
    tags: ["NestJS", "Express", "Swagger"],
    span: "lg:col-span-2",
  },
  {
    icon: Layers,
    title: "Frontend engineering",
    body: "React interfaces with loading, empty and error states handled.",
    tags: ["React", "Tailwind", "MUI"],
    span: "lg:col-span-2",
  },
  {
    icon: ShieldCheck,
    title: "Auth & access control",
    body: "JWT with per-organization roles, and invites that can't take over an existing account.",
    tags: ["JWT", "RBAC"],
    span: "lg:col-span-3",
  },
  {
    icon: Gauge,
    title: "Performance & hardening",
    body: "The right indexes, batched queries, slow list endpoints rewritten, and unprotected routes closed.",
    tags: ["Indexes", "Security"],
    span: "lg:col-span-3",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="What I do"
          title="Services built around"
          accent="working products"
          description="I take a feature from the schema to the screen, so the API and the interface that uses it are built together."
        />

        <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div key={s.title} variants={staggerChild} className={s.span}>
                <SpotlightCard className="group flex h-full flex-col p-6 md:p-7">
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <span
                        className={`grid place-items-center rounded-2xl border border-white/10 transition-all duration-400 group-hover:border-cyan-400/35 ${
                          s.featured ? "h-14 w-14" : "h-11 w-11"
                        }`}
                        style={{
                          background:
                            "linear-gradient(140deg, rgba(34,211,238,0.14), rgba(139,92,246,0.12))",
                        }}
                      >
                        <Icon
                          size={s.featured ? 24 : 19}
                          className="text-cyan-300 transition-transform duration-400 group-hover:scale-110"
                        />
                      </span>
                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-white/15 transition-all duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                      />
                    </div>

                    <h3
                      className={`font-display font-semibold tracking-tight text-white ${
                        s.featured ? "text-xl md:text-2xl" : "text-[15px] md:text-base"
                      }`}
                    >
                      {s.title}
                    </h3>

                    <p
                      className={`mt-2.5 leading-relaxed text-white/50 ${
                        s.featured ? "text-[15px]" : "text-[13.5px]"
                      }`}
                    >
                      {s.body}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {s.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
