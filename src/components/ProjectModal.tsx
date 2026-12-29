"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Tag } from "lucide-react";
import type { Project } from "./ProjectsSection";

type ProjectModalProps = {
  onClose: () => void;
  project: Project | null;
};

export default function ProjectModal({ onClose, project }: ProjectModalProps) {
  const isOpen = project !== null;
  const CoverIcon = project?.mock.appIcon;

  // Close on Escape, and freeze the page behind the sheet
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  // Rendered on <body>: inside <main> the navbar would cover the close button.
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[var(--panel-deep)]/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            className="scrollbar-thin relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[28px] border border-white/10 bg-[var(--panel)]/95 shadow-[0_-20px_80px_-30px_rgba(0,0,0,1)] sm:rounded-[28px]"
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover */}
            <div className="relative aspect-[16/8] w-full overflow-hidden">
              <div
                aria-hidden
                className="grid h-full w-full place-items-center text-white/85"
                style={{
                  background: `linear-gradient(155deg, rgb(${project.mock.rgb} / 0.95), rgb(${project.mock.rgb} / 0.3))`,
                }}
              >
                {CoverIcon && <CoverIcon size={72} strokeWidth={1.25} className="-mt-16" />}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--panel)] via-[var(--panel)]/45 to-transparent" />

              <button
                autoFocus
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-[var(--bg)]/70 text-white/70 backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:border-white/30 hover:text-white"
              >
                <X size={16} />
              </button>

              {/* Title block over cover */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="chip chip-mono !bg-[var(--bg)]/70 backdrop-blur-md">
                    <Tag size={9} />
                    {project.category}
                  </span>
                </div>
                <h2 className="display-md text-white">{project.title}</h2>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-8 p-6 md:p-8">
              <p className="lede text-pretty">{project.description}</p>

              {/* Features */}
              {project.keyFeatures.length > 0 && (
                <div>
                  <h3 className="eyebrow mb-4 !tracking-[0.18em]">What it does</h3>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {project.keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.022] p-3"
                      >
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-cyan-400/15">
                          <Check size={9} className="text-cyan-300" strokeWidth={3} />
                        </span>
                        <span className="text-[13px] leading-relaxed text-white/65">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Stack */}
              <div>
                <h3 className="eyebrow mb-4 !tracking-[0.18em]">Built with</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="chip chip-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
