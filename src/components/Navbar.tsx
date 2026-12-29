"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Avatar from "./Avatar";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "Work", id: "projects" },
  { label: "Services", id: "services" },
  { label: "Stack", id: "skills" },
  { label: "About", id: "about" },
  { label: "Setup", id: "workspace" },
  { label: "Journey", id: "experience" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    [...navItems.map((i) => i.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const goTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setActive(id);
    setOpen(false);
  }, []);

  // Lock body scroll while the mobile sheet is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="fixed inset-x-0 top-0 z-[80] flex justify-center px-4 pt-4 md:pt-5"
      >
        <nav
          className={`flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 md:px-4 ${
            scrolled
              ? "border-white/[0.12] bg-[var(--panel)]/80 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
              : "border-white/[0.06] bg-white/[0.02] backdrop-blur-xl"
          }`}
        >
          {/* Wordmark */}
          <button
            onClick={() => goTo("hero")}
            className="group flex shrink-0 items-center gap-2.5 pl-1.5"
            aria-label="Back to top"
          >
            <span className="relative grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-cyan-400/25 to-violet-500/25">
              <Avatar size={32} />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </span>
            <span className="font-display hidden text-[15px] font-semibold tracking-tight text-white/90 transition-colors group-hover:text-white sm:block">
              Rao Abid{" "}
              <span className="text-white/60">Saleem</span>
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => goTo(item.id)}
                    className={`relative rounded-full px-3 py-1.5 text-[13.5px] font-medium transition-colors duration-300 xl:px-3.5 ${
                      isActive ? "text-white" : "text-white/55 hover:text-white/90"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right cluster */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            <button
              onClick={() => goTo("contact")}
              className="group hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[13px] font-semibold text-white transition-all duration-300 hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-200 sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white transition-colors hover:bg-white/[0.1] lg:hidden"
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[79] bg-[var(--bg)]/92 backdrop-blur-2xl lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.ul
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-center gap-1 px-8"
              onClick={(e) => e.stopPropagation()}
            >
              {[...navItems, { label: "Contact", id: "contact" }].map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                >
                  <button
                    onClick={() => goTo(item.id)}
                    className="group flex w-full items-baseline gap-4 border-b border-white/[0.06] py-4 text-left"
                  >
                    <span className="num-index text-[11px] text-cyan-400/60">
                      0{i + 1}
                    </span>
                    <span
                      className={`font-display text-2xl font-semibold tracking-tight transition-colors ${
                        active === item.id
                          ? "grad-text"
                          : "text-white/70 group-hover:text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
