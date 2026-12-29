"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import CodeRunner from "./CodeRunner";
import CountUp from "./ui/CountUp";
import LocalTime from "./ui/LocalTime";

const ROLES = [
  "Full Stack Developer",
  "MERN + NestJS Engineer",
  "SaaS Product Builder",
  "Realtime App Developer",
];

const STATS = [
  { value: 4, suffix: "", label: "Featured products" },
  { value: 2, suffix: "", label: "With realtime features" },
  { value: 30, suffix: "+", label: "Tools in my stack" },
];

/** Cycles the role line with a blurred crossfade. */
function RoleRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-grid align-bottom">
      {ROLES.map((role, i) => (
        <motion.span
          key={role}
          aria-hidden={i !== index}
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={false}
          animate={
            i === index
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: i < index ? -14 : 14, filter: "blur(7px)" }
          }
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {role}
        </motion.span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 96,
        behavior: "smooth",
      });
    }
  }, []);

  const goToContact = useCallback(() => scrollTo("contact"), [scrollTo]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 md:pt-32"
    >
      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* ───────────── Copy column ───────────── */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="badge-live">
                <span className="pulse-dot" />
                Open to full-stack &amp; SaaS projects
              </span>
              <span className="chip chip-mono">
                <MapPin size={11} />
                Lahore · <LocalTime className="text-white/80" />
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="display-xl mt-6 text-balance"
            >
              Rao
              <br />
              Abid <span className="grad-text">Saleem</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="font-display mt-5 flex items-center gap-3 text-lg font-semibold tracking-tight text-white sm:text-xl"
            >
              <span className="h-5 w-1 shrink-0 rounded-full bg-gradient-to-b from-cyan-300 to-violet-500" />
              <RoleRotator />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48 }}
              className="lede mt-6 max-w-xl text-pretty"
            >
              I build multi-tenant SaaS products across the whole stack, from the
              database schema to the dashboard, with{" "}
              <span className="font-medium text-cyan-300">NestJS</span>,{" "}
              <span className="font-medium text-cyan-300">Express</span> and{" "}
              <span className="font-medium text-cyan-300">React</span>. Currently at
              Preesoft in Lahore.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <button onClick={goToContact} className="btn btn-primary">
                <span className="relative z-10 flex items-center gap-2">
                  Start a project
                  <ArrowUpRight size={16} />
                </span>
              </button>

              <button onClick={() => scrollTo("projects")} className="btn btn-ghost">
                <Sparkles size={15} />
                See my work
              </button>
            </motion.div>

            {/* Stat row */}
            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/[0.07] pt-7"
            >
              {STATS.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="mt-1.5 text-[11px] leading-snug text-white/45 sm:text-xs">
                    {s.label}
                  </dt>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ───────────── Interactive card column ───────────── */}
          <div className="relative z-10 px-6 sm:px-12 lg:px-4">
            <CodeRunner onCta={goToContact} />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="num-index text-[10px] uppercase tracking-[0.25em] text-white/25">
          scroll
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-cyan-300 to-transparent"
            animate={{ y: [-12, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
