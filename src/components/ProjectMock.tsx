"use client";

import React, { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { RevealGroup, staggerChild } from "./ui/Reveal";

/* ───────────────── decorative-motion gate ─────────────────

   Whether the floating artwork may loop at all is a property of the page, not
   of any one card: the reader asked for less motion, or the tab is in the
   background, or this is a touch device where the float is decoration nobody
   is hovering over anyway. The cards share one set and one answer. */

const subscribers = new Set<() => void>();
let ambient = false;
let detach: (() => void) | null = null;

const readAmbient = () =>
  !document.hidden &&
  !window.matchMedia("(pointer: coarse)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function subscribe(notify: () => void) {
  if (!detach) {
    const coarse = window.matchMedia("(pointer: coarse)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const push = () => {
      const next = readAmbient();
      if (next === ambient) return;
      ambient = next;
      for (const f of subscribers) f();
    };
    document.addEventListener("visibilitychange", push);
    coarse.addEventListener("change", push);
    still.addEventListener("change", push);
    ambient = readAmbient();
    detach = () => {
      document.removeEventListener("visibilitychange", push);
      coarse.removeEventListener("change", push);
      still.removeEventListener("change", push);
      detach = null;
    };
  }

  subscribers.add(notify);
  return () => {
    subscribers.delete(notify);
    if (subscribers.size === 0) detach?.();
  };
}

/** False on the server and on the first client frame, so the markup agrees. */
const useAmbientMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => ambient,
    () => false
  );

export type Mock = {
  /** Panel accent as "r g b", so one value drives the wash, rings and tiles. */
  rgb: string;
  /** Light tint of the accent: reads on the dark canvas and on the panel. */
  hi: string;
  /** Deep tint of the same accent, for the white light-theme card. */
  ink: string;
  /** Name on the device's title bar. */
  app: string;
  appIcon: LucideIcon;
  /** The product's promise, in one line. */
  headline: string;
  /** Four capabilities, laid out as the app's home grid. */
  tiles: { icon: LucideIcon; label: string }[];
  /** Two labels that float clear of the device's edges. */
  chips: { icon: LucideIcon; label: string; at: string }[];
};

/** The accent wash every piece of artwork sits on. */
function AccentPanel({
  rgb,
  active,
  children,
}: {
  rgb: string;
  /** False once the card is well away from the viewport. */
  active: boolean;
  children: React.ReactNode;
}) {
  const fade = "radial-gradient(125% 105% at 50% 38%, #000 32%, transparent 80%)";

  return (
    <div
      className="mock-screen relative h-full w-full overflow-hidden rounded-[22px]"
      style={{
        background: `linear-gradient(155deg, rgb(${rgb} / 0.95) 0%, rgb(${rgb} / 0.6) 44%, rgb(${rgb} / 0.22) 100%)`,
      }}
    >
      {/* dot grid, faded out at the edges */}
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1.2px)",
          backgroundSize: "17px 17px",
          opacity: 0.25,
          maskImage: fade,
          WebkitMaskImage: fade,
        }}
      />

      {/* light pooling behind the artwork */}
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[64px]"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.42), transparent 62%)",
        }}
      />

      {/* orbit rings */}
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[128%] w-[128%] -translate-x-1/2 -translate-y-1/2 opacity-45"
      >
        <circle cx="200" cy="200" r="118" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="2 9" />
        <circle cx="200" cy="200" r="166" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1" strokeDasharray="2 13" />
      </svg>

      <div className="relative grid h-full place-items-center px-6 py-7">
        <motion.div
          className="relative"
          animate={active ? { y: [0, -9, 0] } : { y: 0 }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

/** A label that floats clear of the artwork. Too cramped to show on a phone. */
function FloatingChip({
  icon: Icon,
  label,
  at,
  hi,
  active,
  delay = 0,
}: {
  icon: LucideIcon;
  label: string;
  at: string;
  hi: string;
  active: boolean;
  delay?: number;
}) {
  return (
    <motion.span
      className={`absolute z-10 hidden items-center gap-1.5 rounded-xl border border-white/15 bg-[#060a14]/85 px-2.5 py-[7px] shadow-[0_16px_34px_-16px_rgba(0,0,0,0.95)] sm:inline-flex ${at}`}
      animate={active ? { y: [0, -7, 0] } : { y: 0 }}
      transition={{ duration: 5.4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <Icon size={12} style={{ color: hi }} />
      <span className="whitespace-nowrap text-[11px] font-semibold text-white/90">
        {label}
      </span>
    </motion.span>
  );
}

export default function ProjectMock({ mock, active }: { mock: Mock; active: boolean }) {
  const { rgb, hi, app, appIcon: AppIcon, headline, tiles, chips } = mock;
  const ambientOn = useAmbientMotion();
  const run = active && ambientOn;

  return (
    <AccentPanel rgb={rgb} active={run}>
      <RevealGroup
        amount={0.3}
        className="w-[198px] rounded-[30px] border border-white/15 bg-[#060a14]/92 p-3 shadow-[0_44px_90px_-34px_rgba(0,0,0,0.95)] sm:w-[230px]"
      >
        <motion.div variants={staggerChild} className="flex items-center gap-2 px-1.5 pb-3 pt-1">
          <AppIcon size={13} className="shrink-0 text-white/70" />
          <span className="font-display truncate text-[12.5px] font-bold tracking-tight text-white">
            {app}
          </span>
          <span className="ml-auto flex gap-1">
            <i className="h-1 w-1 rounded-full bg-white/30" />
            <i className="h-1 w-1 rounded-full bg-white/30" />
            <i className="h-1 w-1 rounded-full bg-white/30" />
          </span>
        </motion.div>

        <motion.div
          variants={staggerChild}
          className="font-display rounded-[14px] px-3 py-2.5 text-center text-[13px] font-bold leading-snug tracking-tight text-[#0a0f1c]"
          style={{ background: `linear-gradient(140deg, ${hi}, rgba(255,255,255,0.86))` }}
        >
          {headline}
        </motion.div>

        <div className="mt-2 grid grid-cols-2 gap-2">
          {tiles.map(({ icon: Icon, label }) => (
            <motion.div
              key={label}
              variants={staggerChild}
              className="flex flex-col items-center gap-1.5 rounded-[13px] border border-white/[0.07] bg-white/[0.06] px-2 py-3"
            >
              <Icon size={15} style={{ color: hi }} />
              <span className="text-center text-[10.5px] font-medium leading-tight text-white/80">
                {label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div variants={staggerChild} className="mt-2 space-y-1.5">
          <span className="block h-5 rounded-lg bg-white/[0.05]" />
          <span className="block h-5 w-2/3 rounded-lg bg-white/[0.04]" />
        </motion.div>
      </RevealGroup>

      {chips.map((chip, i) => (
        <FloatingChip key={chip.label} {...chip} hi={hi} active={run} delay={i * 1.3} />
      ))}
    </AccentPanel>
  );
}
