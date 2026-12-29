"use client";

import React from "react";

const ROW_ONE = [
  "TypeScript", "Node.js", "NestJS", "Express", "React", "PostgreSQL",
  "Prisma", "MongoDB", "Mongoose", "Tailwind CSS", "Material UI", "TanStack Query",
];

const ROW_TWO = [
  "Socket.IO", "Stripe", "Supabase", "Firebase", "Puppeteer", "AWS S3", "AWS ECS",
  "Docker", "GitHub Actions", "Cloudflare", "Jest", "Playwright", "Swagger", "Zustand",
];

function Row({ items, reverse, duration }: { items: string[]; reverse?: boolean; duration: string }) {
  // Duplicated once so the -50% keyframe loops seamlessly
  const doubled = [...items, ...items];

  return (
    <div className="marquee-mask overflow-hidden">
      <div
        className={`marquee-track ${reverse ? "reverse" : ""}`}
        style={{ "--dur": duration } as React.CSSProperties}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.07] bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-white/60 backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/30 hover:text-cyan-200"
          >
            <span className="h-1 w-1 rounded-full bg-cyan-400/60" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Two counter-scrolling bands of the stack. Pauses on hover. */
export default function TechMarquee() {
  return (
    <section
      aria-label="Technologies I work with"
      className="relative border-y border-white/[0.06] bg-white/[0.012] py-10 backdrop-blur-sm"
    >
      <div className="flex flex-col gap-3">
        <Row items={ROW_ONE} duration="48s" />
        <Row items={ROW_TWO} reverse duration="56s" />
      </div>
    </section>
  );
}
