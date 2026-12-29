"use client";

import React, { useCallback, useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Element to render as. Defaults to a div. */
  as?: "div" | "article" | "li" | "section";
  onClick?: () => void;
};

/**
 * Card that tracks the cursor and feeds --mx/--my to the `.spot` gradient,
 * producing a soft light that follows the pointer across the surface.
 * Pointer reads are throttled to one per animation frame.
 */
export default function SpotlightCard({
  children,
  className = "",
  as = "div",
  onClick,
}: Props) {
  const elRef = useRef<HTMLElement | null>(null);
  const frame = useRef<number | null>(null);

  // Callback ref: the node is captured on attach, never read during render.
  const setRef = useCallback((node: HTMLElement | null) => {
    elRef.current = node;
  }, []);

  const handleMove = useCallback((e: React.MouseEvent) => {
    const el = elRef.current;
    if (!el || frame.current !== null) return;

    const { clientX, clientY } = e;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - r.left}px`);
      el.style.setProperty("--my", `${clientY - r.top}px`);
    });
  }, []);

  const props = {
    ref: setRef,
    onMouseMove: handleMove,
    onClick,
    className: `card spot ${className}`,
  };

  if (as === "article") return <article {...props}>{children}</article>;
  if (as === "li") return <li {...props}>{children}</li>;
  if (as === "section") return <section {...props}>{children}</section>;
  return <div {...props}>{children}</div>;
}
