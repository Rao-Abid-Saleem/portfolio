"use client";

import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  motion,
  motionValue,
  useInView,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectMock from "./ProjectMock";
import type { Project } from "./ProjectsSection";

/** Where the first card parks, clear of the floating navbar. */
const PIN = 104;
/** Vertical gap between the stacked top edges. */
const STEP = 15;
/** How far a card shrinks back for each card covering it. */
const RECEDE = 0.019;
/**
 * How many layers of the deck stay visible. Past this the stagger and the
 * shrink both stop, so a long deck reads like a short one
 * instead of marching its top edge halfway down the screen and squeezing the
 * oldest card to nothing.
 */
const LAYERS = 4;
/** How far outside the viewport a card may be and still animate its artwork. */
const KEEP_ALIVE = 220;
/** A card this far covered shows no artwork at all. */
const BURIED_AT = 0.92;

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/** What the deck's single measuring pass writes to each card. */
type CardMotion = {
  scale: MotionValue<number>;
  veil: MotionValue<number>;
  /** 1 while the card's artwork should animate, 0 while it should hold still. */
  live: MotionValue<number>;
};

const newCardMotion = (): CardMotion => ({
  scale: motionValue(1),
  veil: motionValue(0),
  live: motionValue(0),
});

/** Writes only on a real change, so framer does no work on a still frame. */
const put = (mv: MotionValue<number>, next: number, epsilon: number) => {
  if (Math.abs(mv.get() - next) > epsilon) mv.set(next);
};

/**
 * One case study, pinned.
 *
 * The cards are siblings in one tall column, each `sticky` a little lower than
 * the last, so they deal themselves into a deck: every card parks under the
 * navbar and the next one slides up over it, leaving a sliver of the one
 * beneath on show.
 *
 * The card owns no scroll work of its own. CaseDeck measures the whole column
 * in one pass and hands each card the three values it needs, as MotionValues,
 * so a scroll frame never re-renders React.
 */
const CaseCard = memo(function CaseCard({
  project,
  index,
  total,
  onOpen,
  register,
  motions,
}: {
  project: Project;
  index: number;
  total: number;
  onOpen: (p: Project) => void;
  register: (index: number, el: HTMLElement | null) => void;
  motions: CardMotion;
}) {
  const node = useRef<HTMLElement | null>(null);
  // whileInView proved unreliable here exactly as it did in Reveal: a
  // programmatic or fast scroll could cancel the entry animation mid-flight and,
  // with once:true, it never resumed — leaving the card stuck half faded.
  const inView = useInView(node, { once: true, amount: 0.15 });

  const attach = useCallback(
    (el: HTMLElement | null) => {
      node.current = el;
      register(index, el);
    },
    [register, index]
  );

  // The only scroll-driven value that has to reach React: whether the artwork
  // animates. It flips at most twice per card per pass through the deck.
  const [animating, setAnimating] = useState(false);
  useMotionValueEvent(motions.live, "change", (v) => setAnimating(v === 1));

  const open = useCallback(() => onOpen(project), [onOpen, project]);

  const { mock } = project;
  const { rgb, hi, ink } = mock;
  const bullets = useMemo(
    () => project.keyFeatures.slice(0, 3),
    [project.keyFeatures]
  );
  const tags = useMemo(() => project.techStack.slice(0, 4), [project.techStack]);

  const surface = useMemo(
    () =>
      ({
        borderColor: `rgb(${rgb} / 0.32)`,
        "--case-hi": hi,
        "--case-ink": ink,
      }) as React.CSSProperties,
    [rgb, hi, ink]
  );

  return (
    <motion.article
      ref={attach}
      style={{
        top: PIN + Math.min(index, LAYERS) * STEP,
        scale: motions.scale,
        transformOrigin: "top center",
      }}
      className="relative mb-10 last:mb-0 lg:sticky lg:mb-[3vh]"
      initial={{ opacity: 0, y: 34 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="case-card relative overflow-hidden rounded-[28px] border bg-[var(--panel)] shadow-[0_-14px_44px_-26px_rgba(0,0,0,0.9),0_44px_100px_-55px_rgba(0,0,0,1)]"
        style={surface}
      >
        {/* accent bleeding in from the top edge */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{
            background: `linear-gradient(180deg, rgb(${rgb} / 0.17), transparent)`,
          }}
        />

        <div className="relative grid lg:min-h-[466px] lg:grid-cols-[1.04fr_0.96fr]">
          {/* ── the words ── */}
          <div className="flex flex-col justify-center gap-5 p-7 sm:p-9 xl:p-11">
            <div>
              <div className="flex items-baseline gap-2">
                <span
                  className="font-display text-[42px] font-extrabold leading-none tracking-tight"
                  style={{ color: "var(--case-tone)" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="num-index text-[13px] text-white/30">
                  / {String(total).padStart(2, "0")}
                </span>
              </div>

              <p
                className="num-index mt-3.5 text-[11.5px] font-semibold tracking-[0.14em]"
                style={{ color: "var(--case-tone)" }}
              >
                {project.category}
              </p>

              <h3 className="font-display mt-2 text-[27px] font-bold leading-[1.1] tracking-tight text-white sm:text-[31px]">
                {project.title}
              </h3>
            </div>

            <p className="line-clamp-3 text-[14px] leading-relaxed text-white/50">
              {project.description}
            </p>

            <ul className="space-y-2.5">
              {bullets.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-[7px] h-[7px] w-[7px] shrink-0 rotate-45 rounded-[1px]"
                    style={{ background: "var(--case-tone)" }}
                  />
                  <span className="text-[13.5px] leading-snug text-white/80">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {tags.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border px-3 py-1.5 text-[11.5px] font-medium text-white/70"
                  style={{ borderColor: `rgb(${rgb} / 0.42)` }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              onClick={open}
              className="group inline-flex w-fit items-center gap-2 text-[13.5px] font-semibold transition-colors"
              style={{ color: "var(--case-tone)" }}
            >
              View case study
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>

          {/* ── the artwork ── */}
          <div className="h-[330px] p-4 sm:h-[400px] lg:h-auto lg:p-5 lg:pl-0">
            <ProjectMock mock={mock} active={animating} />
          </div>
        </div>

        {/* dims as the next card takes over */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[var(--bg)]"
          style={{ opacity: motions.veil }}
        />
      </div>
    </motion.article>
  );
});

/**
 * The deck, and the only thing in it that listens to the page scroll.
 *
 * One passive listener, one animation frame, and one measuring pass for all
 * the cards: every rect is read before any MotionValue is written, so a
 * frame never alternates read-write-read and forces the layout engine to flush
 * in between. Each card is then handed its own values, so no scroll frame
 * reaches React at all.
 */
export default function CaseDeck({
  projects,
  onOpen,
}: {
  projects: Project[];
  onOpen: (p: Project) => void;
}) {
  const count = projects.length;
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const schedule = useRef<() => void>(() => {});

  // One set of values per card, rebuilt only when the deck's length changes.
  const pool = useMemo(
    () => Array.from({ length: count }, newCardMotion),
    [count]
  );

  const register = useCallback((index: number, el: HTMLElement | null) => {
    nodes.current[index] = el;
    schedule.current();
  }, []);

  useEffect(() => {
    nodes.current.length = count;

    const stacked = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    // Layout heights change on resize, never on scroll, so they are read once
    // and reused rather than measured again every frame.
    let heights: number[] = [];
    let heightsStale = true;

    const read = () => {
      frame = 0;
      const cards = nodes.current;
      const quiet = still.matches;

      if (!stacked.matches || quiet) {
        for (let i = 0; i < count; i++) {
          const m = pool[i];
          if (!m) continue;
          put(m.scale, 1, 0.0005);
          put(m.veil, 0, 0.002);
          // Off the stack the artwork still breathes, unless the reader asked
          // for stillness.
          const el = cards[i];
          const onScreen =
            !quiet &&
            !!el &&
            (() => {
              const r = el.getBoundingClientRect();
              return r.bottom > -KEEP_ALIVE && r.top < window.innerHeight + KEEP_ALIVE;
            })();
          put(m.live, onScreen ? 1 : 0, 0.5);
        }
        return;
      }

      if (heightsStale) {
        heights = cards.map((el) => (el ? el.offsetHeight : 0));
        heightsStale = false;
      }

      // ── one read pass ──
      const tops = new Array<number>(count);
      for (let i = 0; i < count; i++) {
        const el = cards[i];
        tops[i] = el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY;
      }

      // ── then one write pass ──
      const viewport = window.innerHeight;
      for (let i = 0; i < count; i++) {
        const m = pool[i];
        const height = heights[i];
        if (!m || !height) continue;

        const top = tops[i];
        const visible = top < viewport + KEEP_ALIVE && top + height > -KEEP_ALIVE;
        if (!visible) {
          put(m.live, 0, 0.5);
          continue;
        }

        // Stops at LAYERS: every term is at most 1 and the total is capped
        // below, so the cards past that point cannot change the answer.
        let depth = 0;
        for (let j = i + 1; j < count && depth < LAYERS; j++) {
          depth += clamp01((top + height - tops[j]) / height);
        }

        const shown = depth < LAYERS ? depth : LAYERS;
        put(m.scale, 1 - shown * RECEDE, 0.0005);
        put(m.veil, shown * 0.16 > 0.44 ? 0.44 : shown * 0.16, 0.002);
        // Deep in the deck every card is still technically on screen — a 15px
        // sliver each — so the viewport alone cannot decide this. A card the
        // next one has covered shows no artwork, so its loops can stop.
        put(m.live, depth > BURIED_AT ? 0 : 1, 0.5);
      }
    };

    const tick = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(read);
    };
    schedule.current = tick;

    const remeasure = () => {
      heightsStale = true;
      tick();
    };

    const onVisibility = () => {
      if (document.hidden) {
        // Park every loop while the tab is in the background.
        for (const m of pool) put(m.live, 0, 0.5);
      } else {
        remeasure();
      }
    };

    read();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", remeasure);
    document.addEventListener("visibilitychange", onVisibility);
    stacked.addEventListener("change", remeasure);
    still.addEventListener("change", remeasure);

    return () => {
      cancelAnimationFrame(frame);
      schedule.current = () => {};
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", remeasure);
      document.removeEventListener("visibilitychange", onVisibility);
      stacked.removeEventListener("change", remeasure);
      still.removeEventListener("change", remeasure);
    };
    // Re-runs when the deck's length changes, so filtering re-measures at once
    // instead of waiting for the next scroll.
  }, [count, pool]);

  return (
    <div className="relative">
      {projects.map((project, i) => (
        <CaseCard
          key={project.id}
          project={project}
          index={i}
          total={count}
          onOpen={onOpen}
          register={register}
          motions={pool[i]}
        />
      ))}

      {/*
        A real spacer, not padding: a sticky box is held inside its parent's
        *content* box, so padding would not extend the deck's reach. Without
        this the container ends at the last card's bottom edge, that card gets
        no sticky range at all, and the whole deck slides away the moment it
        arrives — nobody ever gets to read it pinned.
      */}
      <div aria-hidden className="hidden lg:block lg:h-[26vh]" />
    </div>
  );
}
