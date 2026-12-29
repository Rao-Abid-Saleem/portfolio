"use client";

import React from "react";
import { MapPin, GraduationCap, Building2, Code2 } from "lucide-react";
import { profile } from "@/content";
import Avatar from "./Avatar";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import SpotlightCard from "./ui/SpotlightCard";

const FACTS = [
  { icon: MapPin, label: "Based in", value: "Lahore, Pakistan" },
  { icon: Building2, label: "Working at", value: "Preesoft" },
  { icon: GraduationCap, label: "Studying", value: "BS Computer Science, Virtual University" },
  { icon: Code2, label: "Mostly in", value: "TypeScript" },
];

const TRAITS = [
  "Models the schema before the screens",
  "Builds the API and its UI together",
  "Validates input and fails clearly",
  "Keeps features working after the next release",
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="shell">
        {/*
          Three grid items rather than two columns, so the "On a team" card can
          sit directly under the portrait on desktop (filling the void the
          narrative column used to leave beside it) while still falling to the
          end of the page on mobile, after the narrative.
        */}
        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch lg:gap-x-14 lg:gap-y-5">
          {/* ── 1. Portrait — column 1, row 1 ── */}
          <Reveal direction="right" className="self-start lg:col-start-1 lg:row-start-1 lg:max-w-[381px]">
            <div className="relative">
              <div className="card relative overflow-hidden p-2">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
                  <Avatar size={380} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--panel-2)] via-transparent to-transparent" />

                  {/* Name plate */}
                  <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-[var(--bg)]/65 px-4 py-3 backdrop-blur-xl">
                    <p className="font-display text-[15px] font-semibold tracking-tight text-white">
                      {profile.name}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-cyan-300/80">
                      Full Stack Developer · Preesoft
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative frame offset */}
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-[28px] border border-cyan-400/15"
              />
            </div>
          </Reveal>

          {/* ── 2. Narrative — column 2, spanning both rows ── */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:flex-col">
            <SectionHeading
              eyebrow="About me"
              title="I build the parts"
              accent="teams rely on daily"
              description="I'm a full stack developer at Preesoft in Lahore, building multi-tenant SaaS products from the database schema to the dashboard."
            />

            <Reveal delay={0.1}>
              <div className="space-y-5 text-[15px] leading-relaxed text-white/60">
                <p>
                  Most of my work is in TypeScript: APIs in Node.js, Express and NestJS, data in
                  MongoDB and PostgreSQL, and interfaces in React. I&apos;ve shipped auth and
                  tenancy, Stripe billing, invoicing engines, PDF documents and realtime chat into
                  products that real teams use every day.
                </p>
                <p>
                  I care about tenant isolation that holds up, endpoints that validate their input
                  and fail clearly, and features that keep working after the next release.
                </p>
                <p>
                  Right now I&apos;m at{" "}
                  <span className="font-medium text-cyan-300">Preesoft</span>, finishing my BS in
                  Computer Science, and going deeper on PostgreSQL, realtime systems and secure API
                  design.
                </p>
              </div>
            </Reveal>

            {/* Fact grid */}
            <Reveal delay={0.18}>
              <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {FACTS.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.label}
                      className="flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.022] px-4 py-3.5 lg:py-4"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-cyan-400/[0.08]">
                        <Icon size={15} className="text-cyan-300" />
                      </span>
                      <div className="min-w-0 lg:flex lg:flex-1 lg:items-center lg:justify-between lg:gap-4">
                        <p className="text-[10.5px] uppercase tracking-wider text-white/35">
                          {f.label}
                        </p>
                        <p className="truncate text-[13.5px] font-medium text-white/85">
                          {f.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* ── 3. How I work — column 1, row 2, under the portrait ── */}
          <Reveal delay={0.26} className="lg:col-start-1 lg:row-start-2 lg:max-w-[381px]">
            <SpotlightCard className="h-full p-6">
              <div className="relative z-10">
                <h3 className="eyebrow mb-4 !tracking-[0.18em]">On a team</h3>
                <ul className="grid gap-2.5">
                  {TRAITS.map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      <span className="text-[13.5px] leading-relaxed text-white/60">
                        {t}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
