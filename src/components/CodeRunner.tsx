"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { ArrowRight, Check, Play, RotateCcw, Rocket, Terminal } from "lucide-react";
import {
  SiMongodb,
  SiNestjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import Avatar from "./Avatar";

/* ───────────────────────── data ───────────────────────── */

type Token = { t: string; c?: string };

/** The "source file" shown at rest. Coloured by hand so it reads like an editor. */
const SOURCE: Token[][] = [
  [{ t: "const", c: "kw" }, { t: " engineer " }, { t: "=", c: "op" }, { t: " {" }],
  [{ t: "  name" }, { t: ":", c: "op" }, { t: "  " }, { t: '"Rao Abid Saleem"', c: "str" }, { t: "," }],
  [{ t: "  base" }, { t: ":", c: "op" }, { t: "  " }, { t: '"Lahore, PK"', c: "str" }, { t: "," }],
  [{ t: "  stack" }, { t: ":", c: "op" }, { t: " [" }, { t: '"NestJS"', c: "str" }, { t: ", " }, { t: '"React"', c: "str" }, { t: "," }],
  [{ t: "           " }, { t: '"Postgres"', c: "str" }, { t: ", " }, { t: '"MongoDB"', c: "str" }, { t: "]," }],
  [{ t: "  ship" }, { t: ":", c: "op" }, { t: "  " }, { t: "()", c: "fn" }, { t: " =>", c: "op" }, { t: " " }, { t: '"production"', c: "str" }, { t: "," }],
  [{ t: "}" }],
];

const TOKEN_COLOR: Record<string, string> = {
  kw: "text-violet-300",
  str: "text-emerald-300/90",
  op: "text-cyan-300",
  fn: "text-amber-300/90",
};

/** Build log streamed after Run is pressed. */
const BUILD_LOG = [
  { text: "npm run build", kind: "cmd" as const, ms: 180 },
  { text: "compiled successfully in 1.4s", kind: "ok" as const, ms: 620 },
  { text: "type check passed · 0 errors", kind: "ok" as const, ms: 520 },
  { text: "tenant isolation tests passed", kind: "ok" as const, ms: 460 },
  { text: "shipping the container…", kind: "run" as const, ms: 560 },
];

const TOTAL_MS = BUILD_LOG.reduce((n, l) => n + l.ms, 0) + 420;

const BADGES = [
  { label: "NestJS", Icon: SiNestjs, tint: "#e0234e", pos: "-left-3 top-[6%]", delay: 0 },
  { label: "React", Icon: SiReact, tint: "#61dafb", pos: "-right-3 top-[26%]", delay: 0.7 },
  { label: "TypeScript", Icon: SiTypescript, tint: "#3178c6", pos: "-left-4 top-[49%]", delay: 1.4 },
  { label: "Node.js", Icon: SiNodedotjs, tint: "#5fa04e", pos: "-right-3 top-[67%]", delay: 2.1 },
  { label: "MongoDB", Icon: SiMongodb, tint: "#47a248", pos: "-left-3 bottom-[5%]", delay: 2.8 },
];

type Phase = "idle" | "building" | "live";

/* ───────────────────── sub-components ───────────────────── */

function CodeBody() {
  return (
    <pre className="num-index flex h-full flex-col justify-center overflow-x-auto px-5 py-5 text-[12.5px] leading-[1.85] text-white/75 sm:text-[13px]">
      <code>
        {SOURCE.map((line, i) => (
          <motion.span
            key={i}
            className="block"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.07, duration: 0.4 }}
          >
            <span className="mr-4 inline-block w-3 select-none text-right text-white/20">
              {i + 1}
            </span>
            {line.map((tok, j) => (
              <span key={j} className={tok.c ? TOKEN_COLOR[tok.c] : undefined}>
                {tok.t}
              </span>
            ))}
          </motion.span>
        ))}
      </code>
    </pre>
  );
}

function BuildBody({ step }: { step: number }) {
  return (
    <div className="num-index flex h-full flex-col justify-center px-5 py-5 text-[12.5px] leading-[2] sm:text-[13px]">
      {BUILD_LOG.slice(0, step).map((line, i) => {
        const done = i < step - 1;
        return (
          <motion.div
            key={line.text}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-start gap-2.5"
          >
            {line.kind === "cmd" ? (
              <span className="mt-[1px] shrink-0 text-cyan-300">$</span>
            ) : done || line.kind === "ok" ? (
              <Check size={13} className="mt-[5px] shrink-0 text-emerald-400" />
            ) : (
              <span className="mt-[6px] h-2.5 w-2.5 shrink-0 animate-spin rounded-full border border-cyan-300/70 border-t-transparent" />
            )}
            <span
              className={
                line.kind === "cmd"
                  ? "text-white/85"
                  : done || line.kind === "ok"
                    ? "text-white/55"
                    : "text-white/80"
              }
            >
              {line.text}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

function LiveBody({ onCta, onReset }: { onCta: () => void; onReset: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-6 text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
        className="relative grid h-[68px] w-[68px] place-items-center rounded-full border border-cyan-300/30 bg-cyan-400/[0.07]"
      >
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full border border-cyan-300/25"
          style={{ animationDuration: "2.6s" }}
        />
        <Rocket size={28} className="text-cyan-300" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="font-display mt-5 text-[17px] font-bold tracking-tight text-white"
      >
        Build passed. Shipped to production.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-2 max-w-[260px] text-[13px] leading-relaxed text-white/45"
      >
        That is the part most teams never reach. Let&apos;s get yours there.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        onClick={onCta}
        className="btn btn-primary mt-6 w-full justify-center"
      >
        <span className="relative z-10 flex items-center gap-2">
          Start a project
          <ArrowRight size={15} />
        </span>
      </motion.button>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.42 }}
        onClick={onReset}
        className="mt-3.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white/40 transition-colors hover:text-cyan-300"
      >
        <RotateCcw size={12} />
        Run again
      </motion.button>
    </div>
  );
}

/* ──────────────────────── motion rig ──────────────────────── */

/** Degrees the card leans at full cursor deflection. */
const MAX_TILT = 10;
/** Pixels the whole rig slides away from the cursor. */
const MAX_SHIFT = 12;
/** How far outside its own box the card starts feeling the cursor, in px. */
const FIELD = 240;

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const smoothstep = (n: number) => n * n * (3 - 2 * n);

/**
 * Two motions in one loop. Left alone, the card drifts on a pair of slow sines
 * that never line up, so it never looks like it is repeating. As the cursor
 * comes within FIELD of it, that drift fades out and the card leans *away* from
 * the cursor instead — the near edge drops back, as if it were being pushed.
 *
 * Everything is written straight to motion values from one rAF loop, so React
 * does not re-render while the card moves. The box is measured on scroll and
 * resize rather than on every pointer move, which would force a layout each time.
 */
function useCardMotion(boxRef: React.RefObject<HTMLDivElement | null>) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheen = useMotionValue(0);

  /** Latest pointer reading — written by the listener, read by the frame loop. */
  const target = useRef({ nx: 0, ny: 0, near: 0, gx: 50, gy: 50 });
  /** What is actually on screen, eased toward the target each frame. */
  const shown = useRef({ rx: 0, ry: 0, tx: 0, ty: 0, gx: 50, gy: 50, g: 0 });
  const canFloat = useRef(true);
  const canTrack = useRef(false);
  const onScreen = useRef(true);
  const box = useRef<DOMRect | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    const fine = window.matchMedia("(pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      canFloat.current = !still.matches;
      canTrack.current = fine.matches && !still.matches;
      if (!canTrack.current) target.current = { nx: 0, ny: 0, near: 0, gx: 50, gy: 50 };
    };
    const measure = () => {
      if (boxRef.current) box.current = boxRef.current.getBoundingClientRect();
    };
    const release = () => {
      target.current = { ...target.current, near: 0 };
    };

    const onMove = (e: PointerEvent) => {
      if (!canTrack.current) return;
      if (!box.current) measure();
      const r = box.current;
      if (!r || !r.width || !r.height) return;

      const halfW = r.width / 2;
      const halfH = r.height / 2;
      const dx = e.clientX - (r.left + halfW);
      const dy = e.clientY - (r.top + halfH);

      // Distance from the card's edge — zero while the cursor is over it.
      const gap = Math.hypot(
        Math.max(0, Math.abs(dx) - halfW),
        Math.max(0, Math.abs(dy) - halfH),
      );

      target.current = {
        nx: clamp(dx / (halfW + FIELD * 0.5), -1, 1),
        ny: clamp(dy / (halfH + FIELD * 0.5), -1, 1),
        near: smoothstep(clamp(1 - gap / FIELD, 0, 1)),
        gx: clamp(((e.clientX - r.left) / r.width) * 100, -25, 125),
        gy: clamp(((e.clientY - r.top) / r.height) * 100, -25, 125),
      };
    };

    sync();
    measure();

    const io =
      el && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              onScreen.current = entry.isIntersecting;
              if (entry.isIntersecting) measure();
            },
            { rootMargin: "120px" },
          )
        : null;
    if (io && el) io.observe(el);

    fine.addEventListener("change", sync);
    still.addEventListener("change", sync);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("blur", release);
    document.addEventListener("mouseleave", release);

    return () => {
      io?.disconnect();
      fine.removeEventListener("change", sync);
      still.removeEventListener("change", sync);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("blur", release);
      document.removeEventListener("mouseleave", release);
    };
  }, [boxRef]);

  useAnimationFrame((time, delta) => {
    if (!onScreen.current) return;

    const t = target.current;
    const c = shown.current;
    const secs = time / 1000;
    // Frame-rate independent easing, so it settles at the same speed on 60Hz and 120Hz.
    const ease = 1 - Math.pow(0.004, Math.min(delta, 48) / 1000);
    const drifting = canFloat.current ? 1 - t.near : 0;

    // The motion it keeps up on its own…
    const driftRx = Math.sin(secs * 0.52) * 2.6 * drifting;
    const driftRy = Math.cos(secs * 0.37) * 3.6 * drifting;
    const driftX = Math.cos(secs * 0.29) * 5 * drifting;
    const driftY = Math.sin(secs * 0.44) * 8 * drifting;

    // …and the lean away from the cursor, which takes over as it closes in.
    const rx = driftRx - t.ny * MAX_TILT * t.near;
    const ry = driftRy + t.nx * MAX_TILT * t.near;
    const tx = driftX - t.nx * MAX_SHIFT * t.near;
    const ty = driftY - t.ny * MAX_SHIFT * 0.55 * t.near;

    c.rx += (rx - c.rx) * ease;
    c.ry += (ry - c.ry) * ease;
    c.tx += (tx - c.tx) * ease;
    c.ty += (ty - c.ty) * ease;
    c.gx += (t.gx - c.gx) * ease;
    c.gy += (t.gy - c.gy) * ease;
    c.g += (t.near * 0.6 - c.g) * ease;

    rotateX.set(c.rx);
    rotateY.set(c.ry);
    x.set(c.tx);
    y.set(c.ty);
    sheenX.set(c.gx);
    sheenY.set(c.gy);
    sheen.set(c.g);
  });

  const sheenBg = useMotionTemplate`radial-gradient(360px circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.10), rgba(34,211,238,0.05) 45%, transparent 68%)`;

  return { rotateX, rotateY, x, y, sheen, sheenBg };
}

/* ───────────────────────── main ───────────────────────── */

export default function CodeRunner({ onCta }: { onCta: () => void }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const boxRef = useRef<HTMLDivElement>(null);
  const { rotateX, rotateY, x, y, sheen, sheenBg } = useCardMotion(boxRef);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const run = useCallback(() => {
    if (phase === "building") return;
    clearTimers();
    setPhase("building");
    setStep(0);

    let elapsed = 0;
    BUILD_LOG.forEach((line, i) => {
      elapsed += line.ms;
      timers.current.push(setTimeout(() => setStep(i + 1), elapsed));
    });
    timers.current.push(setTimeout(() => setPhase("live"), TOTAL_MS));
  }, [phase, clearTimers]);

  const reset = useCallback(() => {
    clearTimers();
    setStep(0);
    setPhase("idle");
  }, [clearTimers]);

  const building = phase === "building";
  const live = phase === "live";

  return (
    <div
      ref={boxRef}
      className="relative mx-auto w-full max-w-[372px] [perspective:1300px] xl:max-w-none"
    >
      {/* Everything inside leans together; depth comes from each layer's own Z. */}
      <motion.div
        className="relative [transform-style:preserve-3d]"
        style={{ rotateX, rotateY, x, y }}
      >
        {/* orbit ring behind the window */}
        <svg
          aria-hidden
          viewBox="0 0 400 520"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[112%] w-[122%] opacity-50 [transform:translate(-50%,-50%)_translateZ(-70px)] xl:w-[122%]"
        >
          <ellipse
            cx="200"
            cy="260"
            rx="188"
            ry="236"
            fill="none"
            stroke="rgba(255,255,255,0.11)"
            strokeWidth="1"
            strokeDasharray="3 9"
          />
          <ellipse
            cx="200"
            cy="260"
            rx="150"
            ry="248"
            fill="none"
            stroke="rgba(34,211,238,0.13)"
            strokeWidth="1"
            strokeDasharray="2 12"
          />
        </svg>

        {/* glow pad */}
        <motion.div
          aria-hidden
          animate={{ opacity: live ? 0.9 : 0.55 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[74%] w-[84%] rounded-full blur-[72px] [transform:translate(-50%,-50%)_translateZ(-110px)] xl:w-[84%]"
          style={{
            background:
              "radial-gradient(circle, rgba(34,211,238,0.28), rgba(124,58,237,0.20) 48%, transparent 72%)",
          }}
        />

        {/* ── the window ── */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto flex h-[484px] w-full max-w-[348px] flex-col overflow-hidden rounded-[26px] border bg-[var(--panel)]/85 backdrop-blur-xl transition-[border-color,box-shadow] duration-700 sm:h-[504px]"
          style={{
            borderColor: live ? "rgba(34,211,238,0.35)" : "rgba(255,255,255,0.09)",
            boxShadow: live
              ? "0 0 0 1px rgba(34,211,238,0.10), 0 34px 90px -40px rgba(34,211,238,0.55)"
              : "0 34px 90px -46px rgba(0,0,0,0.95)",
          }}
        >
          {/* chrome */}
          <div className="flex shrink-0 items-center gap-3 border-b border-white/[0.06] px-4 py-3">
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <div className="num-index flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/[0.04] px-3 py-1 text-[10.5px] text-white/35">
              <Terminal size={10} className="shrink-0" />
              <span className="truncate">engineer.ts</span>
            </div>
            <span
              className={`num-index shrink-0 text-[9.5px] uppercase tracking-[0.18em] transition-colors duration-500 ${
                live ? "text-emerald-400/90" : "text-white/25"
              }`}
            >
              {live ? "live" : building ? "build" : "idle"}
            </span>
          </div>

          {/* identity strip */}
          <div className="flex shrink-0 items-center gap-3.5 border-b border-white/[0.06] px-5 py-4">
            <div className="relative shrink-0">
              <span
                aria-hidden
                className="absolute -inset-[2px] rounded-full opacity-80"
                style={{ background: "var(--flow)" }}
              />
              <span className="relative block h-[52px] w-[52px] overflow-hidden rounded-full border-2 border-[var(--panel)]">
                <Avatar size={52} />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--panel)] bg-emerald-400" />
            </div>
            <div className="min-w-0">
              <p className="font-display truncate text-[15px] font-bold tracking-tight text-white">
                Rao Abid Saleem
              </p>
              <p className="num-index mt-0.5 truncate text-[11px] text-cyan-300/75">
                Full Stack Developer
              </p>
            </div>
          </div>

          {/* body */}
          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              {phase === "idle" && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, filter: "blur(5px)" }}
                  transition={{ duration: 0.28 }}
                  className="h-full"
                >
                  <CodeBody />
                </motion.div>
              )}
              {building && (
                <motion.div
                  key="building"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, filter: "blur(5px)" }}
                  transition={{ duration: 0.28 }}
                  className="h-full"
                >
                  <BuildBody step={step} />
                </motion.div>
              )}
              {live && (
                <motion.div
                  key="live"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="h-full"
                >
                  <LiveBody onCta={onCta} onReset={reset} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* run bar */}
          {!live && (
            <div className="shrink-0 border-t border-white/[0.06] p-4">
              <button
                onClick={run}
                disabled={building}
                className="btn btn-primary w-full justify-center disabled:cursor-wait"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {building ? (
                    <>
                      <span className="h-3 w-3 animate-spin rounded-full border-2 border-[var(--bg)]/40 border-t-[var(--bg)]" />
                      Building…
                    </>
                  ) : (
                    <>
                      <Play size={14} fill="currentColor" />
                      Run
                    </>
                  )}
                </span>
              </button>

              {/* progress rail */}
              <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "var(--flow)" }}
                  initial={false}
                  animate={{ width: building ? "100%" : "0%" }}
                  transition={{ duration: building ? TOTAL_MS / 1000 : 0.3, ease: "linear" }}
                />
              </div>
            </div>
          )}

          {/* light that follows the cursor across the glass */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 z-30"
            style={{ background: sheenBg, opacity: sheen }}
          />
        </motion.div>

        {/* ── floating stack badges ── */}
        {BADGES.map(({ label, Icon, tint, pos, delay }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.8, z: 60 }}
            animate={{ opacity: 1, scale: 1, z: 60, y: [0, -9, 0] }}
            transition={{
              opacity: { duration: 0.5, delay: 0.8 + delay * 0.12 },
              scale: { duration: 0.5, delay: 0.8 + delay * 0.12 },
              y: { duration: 5.2, repeat: Infinity, ease: "easeInOut", delay },
            }}
            className={`glass pointer-events-none absolute z-20 hidden items-center gap-1.5 rounded-xl px-2.5 py-[7px] shadow-[0_14px_36px_-18px_rgba(0,0,0,0.95)] xl:flex ${pos}`}
          >
            <Icon size={12.5} style={{ color: tint }} />
            <span className="whitespace-nowrap text-[11px] font-semibold text-white/85">
              {label}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
