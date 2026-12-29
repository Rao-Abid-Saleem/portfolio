"use client";

import React, { useCallback } from "react";
import { Moon, Sun } from "lucide-react";

export const THEME_KEY = "theme";

/**
 * Theme switch.
 *
 * Deliberately holds no React state: the current theme lives on
 * <html data-theme>, written before first paint by the inline script in
 * layout.tsx. Mirroring it into state would mean rendering "dark" on the
 * server and correcting it after hydration — a flash, plus a setState in an
 * effect. Instead both icons are rendered and CSS reveals the right one, so
 * the server and client markup are identical whichever theme is stored.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage can be blocked (private mode, cookie settings). The switch
      // still works for this page view; it just won't be remembered.
    }
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
      className={`group relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text)] ${className}`}
    >
      <span className="theme-icon theme-icon--dark">
        <Moon size={15} />
      </span>
      <span className="theme-icon theme-icon--light">
        <Sun size={15} />
      </span>
    </button>
  );
}
