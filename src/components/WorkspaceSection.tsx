"use client";

import React, { useRef } from "react";
import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { Clock, Container, Database, FlaskConical, SquareTerminal } from "lucide-react";
import type { IconComponent } from "./ui/types";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import LocalTime from "./ui/LocalTime";

/** The GLB scene is heavy and client-only — keep it out of the server bundle. */
const ThreeModel = dynamic(() => import("./ThreeModel"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="num-index text-[11px] uppercase tracking-[0.22em] text-white/20">
        loading scene…
      </div>
    </div>
  ),
});

type Row = { icon: IconComponent; label: string; value: React.ReactNode };

const SETUP: Row[] = [
  { icon: SquareTerminal, label: "Runtime", value: "Node.js · TypeScript" },
  { icon: Database, label: "Data", value: "PostgreSQL · MongoDB · Supabase" },
  { icon: FlaskConical, label: "Testing", value: "Jest · Playwright · Postman" },
  { icon: Container, label: "Shipping", value: "Docker · GitHub Actions · AWS ECS" },
];

export default function WorkspaceSection() {
  // The model is 6 MB, so it only loads once the visitor gets near it.
  const stage = useRef<HTMLDivElement>(null);
  const nearby = useInView(stage, { once: true, margin: "300px 0px" });

  return (
    <section id="workspace" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="The setup"
          title="What I use to"
          accent="get it shipped"
          description="The everyday tools behind the work. Drag the desk to spin it around."
        />

        <div className="grid items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* ── 3D stage ── */}
          <Reveal direction="right" amount={0.05}>
            <div className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[70px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(34,211,238,0.24), rgba(124,58,237,0.18) 48%, transparent 72%)",
                }}
              />

              <div className="card relative overflow-hidden p-2 sm:p-3">
                <div className="flex items-center justify-between px-3 pb-2 pt-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <span className="num-index text-[10px] uppercase tracking-[0.2em] text-white/30">
                    workspace.glb
                  </span>
                </div>

                <div ref={stage} className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-gradient-to-b from-white/[0.035] to-transparent sm:aspect-[7/6]">
                  {nearby && <ThreeModel />}

                  <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2">
                    <span className="chip chip-mono backdrop-blur-md">drag to orbit</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ── Setup list ── */}
          <div className="flex flex-col">
            <Reveal delay={0.08}>
              <p className="text-[15px] leading-relaxed text-white/55">
                TypeScript from the API to the interface, a real database behind it, and a
                container that goes through the same pipeline every time.
              </p>
            </Reveal>

            <ul className="mt-8 flex flex-1 flex-col gap-px overflow-hidden rounded-[20px] border border-white/[0.07]">
              {SETUP.map((row, i) => {
                const Icon = row.icon;
                return (
                  <Reveal as="li" key={row.label} delay={0.14 + i * 0.07} className="flex flex-1 flex-col">
                    <div className="flex flex-1 items-center gap-4 bg-white/[0.022] px-5 py-4 transition-colors hover:bg-white/[0.045]">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300">
                        <Icon size={15} />
                      </span>
                      <div className="min-w-0">
                        <p className="eyebrow !text-[10px]">{row.label}</p>
                        <p className="mt-1 text-[13.5px] text-white/70">{row.value}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

              <Reveal as="li" delay={0.42} className="flex flex-1 flex-col">
                <div className="flex flex-1 items-center gap-4 bg-white/[0.022] px-5 py-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300">
                    <Clock size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow !text-[10px]">Right now</p>
                    <p className="mt-1 flex items-center gap-2 text-[13.5px] text-white/70">
                      Lahore ·<LocalTime className="text-white/85" />
                    </p>
                  </div>
                </div>
              </Reveal>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
