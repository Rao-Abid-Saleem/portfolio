"use client";

import React from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={`mb-12 md:mb-16 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}
    >
      <Reveal delay={0}>
        <div
          className={`mb-4 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
        >
          <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-transparent" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 id={id} className="display-lg text-balance">
          {title}{" "}
          {accent && <span className="grad-text">{accent}</span>}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.16}>
          <p className="lede mt-5 text-pretty">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
