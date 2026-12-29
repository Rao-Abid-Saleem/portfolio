"use client";

import React, { ReactNode, useEffect, useRef } from "react";

type MainLayoutProps = { children: ReactNode };

/**
 * Ambient canvas: a constellation of drifting nodes that link up when close,
 * with a subtle pull toward the cursor. Sits under three blurred aurora blobs
 * and a masked grid veil.
 */
const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = { x: -9999, y: -9999 };

    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    let nodes: Node[] = [];

    const resize = () => {
      // The constellation is soft dots and hairlines, so it does not need the
      // full device resolution — and at DPR 2 on a large display this surface
      // is over seven megapixels, cleared and redrawn every frame. 1.5 is
      // indistinguishable here and costs 44% fewer pixels.
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Node count scales with viewport area, capped for low-end devices
      const count = Math.min(Math.round((width * height) / 26000), 62);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.8,
      }));
      rebuildSprites?.();
    };

    let rebuildSprites: (() => void) | null = null;

    const linkDistance = () => (width >= 1280 ? 165 : width >= 768 ? 135 : 100);

    // Canvas can't use CSS variables, so sample them and re-sample on theme change.
    let node = "#22d3ee";
    let nodeHot = "#a5f3fc";
    let linkRGB = "34, 211, 238";
    let linkAlpha = 0.3;

    const readPalette = () => {
      const cs = getComputedStyle(document.documentElement);
      node = cs.getPropertyValue("--node").trim() || node;
      nodeHot = cs.getPropertyValue("--node-hot").trim() || nodeHot;
      const light = document.documentElement.dataset.theme === "light";
      linkRGB = light ? "30, 64, 110" : "34, 211, 238";
      linkAlpha = light ? 0.42 : 0.3;
    };
    readPalette();

    /**
      * Each node used to be an arc drawn with `shadowBlur`, which makes the
      * renderer rasterise a blurred copy per node — sixty-odd blurs per frame.
      * The glow is the same every time, so it is drawn once into a sprite and
      * stamped from then on.
      */
    let glow: HTMLCanvasElement | null = null;
    let glowHot: HTMLCanvasElement | null = null;

    const rgbOf = (hex: string) => {
      const h = hex.replace("#", "").trim();
      const n = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
      const v = parseInt(n, 16);
      return Number.isNaN(v) ? "34,211,238" : `${(v >> 16) & 255},${(v >> 8) & 255},${v & 255}`;
    };

    const SPRITE = 64;
    const makeGlow = (hex: string, core: number) => {
      const c = document.createElement("canvas");
      c.width = c.height = Math.round(SPRITE * dpr);
      const g = c.getContext("2d");
      if (!g) return null;
      g.scale(dpr, dpr);
      const rgb = rgbOf(hex);
      const half = SPRITE / 2;
      const grad = g.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, `rgba(${rgb},1)`);
      grad.addColorStop(core, `rgba(${rgb},0.95)`);
      grad.addColorStop(core + 0.12, `rgba(${rgb},0.34)`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.beginPath();
      g.arc(half, half, half, 0, Math.PI * 2);
      g.fill();
      return c;
    };

    const buildSprites = () => {
      glow = makeGlow(node, 0.22);
      glowHot = makeGlow(nodeHot, 0.26);
    };
    buildSprites();
    rebuildSprites = buildSprites;

    const themeWatcher = new MutationObserver(() => {
      readPalette();
      buildSprites();
    });
    themeWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = linkDistance();

      // Links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist >= maxDist) continue;

          const t = 1 - dist / maxDist;
          ctx.strokeStyle = `rgba(${linkRGB}, ${t * linkAlpha})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      // Nodes
      for (const n of nodes) {
        const near = Math.hypot(n.x - pointer.x, n.y - pointer.y) < 140;
        const sprite = near ? glowHot : glow;
        const span = near ? (n.r * 1.5 + 12) * 2 : (n.r + 5) * 2;
        if (sprite) {
          ctx.drawImage(sprite, n.x - span / 2, n.y - span / 2, span, span);
        } else {
          ctx.beginPath();
          ctx.fillStyle = near ? nodeHot : node;
          ctx.arc(n.x, n.y, near ? n.r * 1.5 : n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const update = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        // Gentle attraction toward the cursor
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < 190 && d > 1) {
          n.x += (dx / d) * 0.28;
          n.y += (dy / d) * 0.28;
        }

        if (n.x <= 0 || n.x >= width) n.vx *= -1;
        if (n.y <= 0 || n.y >= height) n.vy *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
        n.y = Math.max(0, Math.min(height, n.y));
      }
    };

    const loop = () => {
      update();
      draw();
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    if (reduced) {
      draw();
    } else {
      loop();
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("pointerleave", onLeave);
    }
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      themeWatcher.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // overflow-x below must be `clip`, not `hidden`: `hidden` would make this div
  // a scroll container, which silently breaks `position: sticky` for everything
  // inside it (the pinned case-study deck). `clip` cuts the same horizontal
  // overflow without creating a scrollport.
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      {/* Aurora wash */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="aurora -top-[18%] left-[-10%] h-[560px] w-[560px] opacity-[var(--aurora-1)]"
          style={{ background: "radial-gradient(circle, #22d3ee 0%, transparent 68%)" }}
        />
        <div
          className="aurora right-[-12%] top-[22%] h-[620px] w-[620px] opacity-[var(--aurora-2)]"
          style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 68%)" }}
        />
        <div
          className="aurora bottom-[-14%] left-[28%] h-[520px] w-[520px] opacity-[var(--aurora-3)]"
          style={{ background: "radial-gradient(circle, #e879f9 0%, transparent 70%)" }}
        />
      </div>

      {/* Constellation */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 select-none"
      />

      {/* Masked grid */}
      <div aria-hidden className="grid-veil fixed inset-0 z-0" />

      <main className="relative z-10">{children}</main>
    </div>
  );
};

export default MainLayout;
