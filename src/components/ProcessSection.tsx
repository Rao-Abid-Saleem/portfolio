"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Database, Rocket, Server } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { RevealGroup, staggerChild } from "./ui/Reveal";

const STEPS = [
  {
    icon: Database,
    title: "Model",
    body: "Mongoose or Prisma schemas, with migrations and indexes planned from the start.",
  },
  {
    icon: Server,
    title: "API",
    body: "Express or NestJS modules with guards, input validation and clear error responses.",
  },
  {
    icon: Code2,
    title: "Interface",
    body: "React with loading, empty and error states handled, plus Socket.IO where it needs to be live.",
  },
  {
    icon: Rocket,
    title: "Ship",
    body: "Docker images through GitHub Actions to AWS ECS.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="How I work"
          title="From the schema"
          accent="to the screen"
          description="I take a feature through every layer, so the API contract and the UI that uses it are built together."
          align="center"
        />

        <RevealGroup
          as="ol"
          className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Connecting rail on desktop */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[46px] hidden h-px lg:block"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(34,211,238,0.35) 12%, rgba(139,92,246,0.3) 55%, rgba(232,121,249,0.22) 85%, transparent)",
            }}
          />

          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.li key={step.title} variants={staggerChild} className="relative">
                <div className="group flex flex-col">
                  {/* Node */}
                  <div className="relative z-10 mb-6 flex items-center gap-4">
                    <span className="relative grid h-[52px] w-[52px] shrink-0 place-items-center rounded-2xl border border-white/10 bg-[var(--panel)] transition-all duration-400 group-hover:border-cyan-400/40">
                      <Icon
                        size={20}
                        className="text-cyan-300 transition-transform duration-400 group-hover:scale-110"
                      />
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-2xl opacity-0 blur-md transition-opacity duration-400 group-hover:opacity-70"
                        style={{
                          background:
                            "linear-gradient(140deg, rgba(34,211,238,0.35), rgba(139,92,246,0.3))",
                        }}
                      />
                    </span>
                    <span className="num-index text-4xl font-bold tracking-tighter text-white/[0.08] transition-colors duration-400 group-hover:text-white/[0.16]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/50">
                    {step.body}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
