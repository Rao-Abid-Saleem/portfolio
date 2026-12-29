"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/content";
import Avatar from "./Avatar";

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Home", id: "hero" },
      { label: "Work", id: "projects" },
      { label: "Services", id: "services" },
      { label: "Stack", id: "skills" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "About", id: "about" },
      { label: "Setup", id: "workspace" },
      { label: "Process", id: "process" },
      { label: "Journey", id: "experience" },
      { label: "Contact", id: "contact" },
    ],
  },
];

const SOCIALS = [
  { href: profile.github, label: "GitHub", icon: FaGithub },
  { href: profile.linkedin, label: "LinkedIn", icon: FaLinkedin },
];

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 96,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[var(--panel-2)]/60 backdrop-blur-sm">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr] md:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-cyan-400/25 to-violet-500/25">
                <Avatar size={36} />
              </span>
              <span className="font-display text-[16px] font-semibold tracking-tight text-white">
                Rao Abid <span className="text-white/60">Saleem</span>
              </span>
            </div>

            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-white/45">
              Full stack developer in Lahore. Multi-tenant SaaS products, from the
              database schema to the dashboard.
            </p>

            <div className="mt-6 flex gap-2">
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-white/45 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/35 hover:text-cyan-300"
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow mb-4 !tracking-[0.18em]">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.id}>
                    <button
                      onClick={() => scrollTo(l.id)}
                      className="text-[13.5px] text-white/45 transition-colors hover:text-cyan-300"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[12.5px] text-white/35">
            © {new Date().getFullYear()} {profile.name}. 3D desk by{" "}
            <a
              href="https://sketchfab.com/3d-models/modern-desk-setup-game-ready-3d-model-346abd870f044ccf955a68bae0365c4a"
              className="underline underline-offset-2 hover:text-cyan-300"
            >
              mandeeprao10576
            </a>
            ,{" "}
            <a
              href="http://creativecommons.org/licenses/by/4.0/"
              className="underline underline-offset-2 hover:text-cyan-300"
            >
              CC BY 4.0
            </a>
            .
          </p>

          <div className="flex items-center gap-5">
            <span className="num-index text-[11px] text-white/25">
              Lahore, PK
            </span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 text-[12px] font-medium text-white/55 transition-all duration-300 hover:border-cyan-400/35 hover:text-cyan-200"
            >
              <ArrowUp
                size={12}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
