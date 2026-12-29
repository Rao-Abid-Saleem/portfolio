"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export interface TimelineItemProps {
  title: string;
  subtitle: string;
  location?: string;
  type?: string;
  period?: string;
  logo?: string;
  description?: string;
  isLast?: boolean;
  isFirst?: boolean;
  index: number;
}

export default function TimelineCard({
  title,
  subtitle,
  location,
  type,
  period,
  logo,
  description,
  isLast = false,
  isFirst = false,
  index,
}: TimelineItemProps) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2, margin: "0px 0px -8% 0px" });

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: -18 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex gap-4 pb-6 last:pb-0"
    >
      {/* Spine + node */}
      <div className="relative flex flex-col items-center">
        <span
          className={`spine-node ${
            isFirst ? "!border-cyan-400/50 shadow-[0_0_0_4px_rgba(34,211,238,0.07)]" : ""
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isFirst ? "bg-cyan-300 shadow-[0_0_8px_#22d3ee]" : "bg-white/25"
            }`}
          />
        </span>
        {!isLast && (
          <span className="mt-1 w-px flex-1 bg-gradient-to-b from-white/[0.12] to-white/[0.03]" />
        )}
      </div>

      {/* Card */}
      <div
        className={`group flex-1 rounded-2xl border px-4 py-4 transition-all duration-400 ${
          isFirst
            ? "border-cyan-400/20 bg-cyan-400/[0.035]"
            : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.14] hover:bg-white/[0.035]"
        }`}
      >
        <div className="flex items-start gap-3.5">
          {/* Logo */}
          <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.04] p-1.5">
            {logo ? (
              <img src={logo} alt={subtitle} className="h-full w-full object-contain" />
            ) : (
              <span aria-hidden className="font-display text-sm font-bold text-cyan-300">{subtitle[0]}</span>
            )}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h4 className="font-display text-[15px] font-semibold leading-snug tracking-tight text-white">
                  {title}
                </h4>
                <p className="mt-0.5 text-[13px] font-medium text-cyan-300/85">
                  {subtitle}
                </p>
              </div>

              {period && (
                <span className="num-index shrink-0 rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[10.5px] text-white/45">
                  {period}
                </span>
              )}
            </div>

            {(location || type) && (
              <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-white/35">
                {location}
                {location && type && <span className="opacity-40">·</span>}
                {type}
              </p>
            )}

            {description && (
              <p className="mt-2.5 text-[13px] leading-relaxed text-white/50">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  );
}
