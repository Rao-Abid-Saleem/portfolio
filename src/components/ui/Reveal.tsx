"use client";

import React, { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "none";

const offsets: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: 32, y: 0 },
  right: { x: -32, y: 0 },
  none: { x: 0, y: 0 },
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Scroll reveal driven by useInView rather than `whileInView`.
 *
 * `whileInView` proved unreliable here: when a block entered the viewport
 * during a fast or programmatic scroll, the animation sometimes never ran and
 * the element stayed at opacity 0. useInView drives a state flag instead, so a
 * re-render always follows the intersection and the element cannot get stuck.
 *
 * It animates opacity and a transform, and nothing else. It used to animate
 * `filter: blur()` as well, which reads beautifully and costs far more than it
 * looks: a blur cannot be composited, so every frame of every reveal rasterises
 * the element again at device resolution. On an integrated GPU driving a
 * high-DPR display that is the difference between a smooth page and a stuttering
 * one, and dozens of blocks on this page reveal.
 */
export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  amount = 0.1,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
  amount?: number;
  as?: "div" | "section" | "li" | "article" | "span";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true,
    amount,
    margin: "0px 0px -8% 0px",
  });
  const still = useReducedMotion();

  const { x, y } = offsets[direction];
  const MotionTag = motion[as] as typeof motion.div;

  // `initial={false}` paints the resting state on the first frame, so asking
  // for less motion never leaves anything invisible or flashing.
  if (still) {
    return (
      <MotionTag ref={ref} className={className} initial={false} animate={{ opacity: 1, x: 0, y: 0 }}>
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, x, y }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Stagger container. Children should be <motion.*> elements using
 * `variants={staggerChild}` — this parent switches them all once it enters view.
 */
export function RevealGroup({
  children,
  className = "",
  amount = 0.1,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  amount?: number;
  as?: "div" | "ol" | "ul" | "section";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true,
    amount,
    margin: "0px 0px -8% 0px",
  });
  const still = useReducedMotion();

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      variants={staggerParent}
      initial={still ? false : "hidden"}
      animate={still || inView ? "visible" : "hidden"}
    >
      {children}
    </MotionTag>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE },
  },
};
