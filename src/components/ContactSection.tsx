"use client";

import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { AlignLeft, ArrowUpRight, Check, Copy, Send, Tag, User } from "lucide-react";
import { profile } from "@/content";
import type { IconComponent } from "./ui/types";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const socialLinks = [
  { href: profile.github, label: "GitHub", icon: FaGithub },
  { href: profile.linkedin, label: "LinkedIn", icon: FaLinkedin },
];

function Field({ icon: Icon, label, alignTop = false, children }: {
  icon: IconComponent;
  label: string;
  alignTop?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[11px] font-medium uppercase tracking-wider text-white/50">{label}</span>
      <span className={`field ${alignTop ? "!items-start" : ""}`}>
        <Icon size={14} className={`shrink-0 text-cyan-400/55 ${alignTop ? "mt-1" : ""}`} />
        {children}
      </span>
    </label>
  );
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; the mailto link still works.
    }
  };

  // No server or API key needed: the brief opens as a draft in the visitor's own email app.
  const openDraft = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Get in touch"
          title="Have something to build?"
          accent="Tell me about it."
          description="A SaaS product to build, an API to harden, or a dashboard that needs live data: share the problem and the rough scope."
          align="center"
        />

        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal direction="right" className="flex flex-col gap-4">
            <div className="card flex flex-1 flex-col justify-center p-6">
              <p className="eyebrow mb-3 !tracking-[0.18em]">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="font-display block break-all text-[17px] font-semibold tracking-tight text-white transition-colors hover:text-cyan-300"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-[12px] font-medium text-white/60 transition-colors hover:border-cyan-400/35 hover:text-cyan-200"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy address"}
              </button>
            </div>

            <div
              className="relative flex flex-1 flex-col justify-center overflow-hidden rounded-[28px] border border-cyan-400/15 p-6"
              style={{ background: "var(--flow-soft)" }}
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span className="pulse-dot" />
                <p className="text-[12.5px] font-semibold text-cyan-100">Open to new work</p>
              </div>
              <p className="text-[13px] leading-relaxed text-white/65">
                Open to collaborating on well-scoped full-stack and SaaS products.
              </p>
            </div>

            <div className="card flex flex-1 flex-col justify-center p-6">
              <p className="eyebrow mb-4 !tracking-[0.18em]">Elsewhere</p>
              <ul className="space-y-1">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/[0.04]"
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={15} className="text-white/40 transition-colors group-hover:text-cyan-300" />
                        <span className="text-[13.5px] font-medium text-white/65 transition-colors group-hover:text-white">
                          {label}
                        </span>
                      </span>
                      <ArrowUpRight size={14} className="text-white/25 transition-colors group-hover:text-cyan-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <form onSubmit={openDraft} className="card p-6 md:p-8">
              <div className="relative z-10">
                <h3 className="font-display mb-6 text-lg font-semibold tracking-tight text-white">Project brief</h3>
                <div className="space-y-4">
                  <Field icon={User} label="Your name">
                    <input type="text" name="name" required placeholder="Jane Doe" autoComplete="name" />
                  </Field>
                  <Field icon={Tag} label="Subject">
                    <input type="text" name="subject" required placeholder="New SaaS dashboard" />
                  </Field>
                  <Field icon={AlignLeft} label="What are you building?" alignTop>
                    <textarea
                      name="message"
                      rows={7}
                      required
                      maxLength={1500}
                      placeholder="The problem, who it's for, and anything that already exists..."
                      className="resize-none"
                    />
                  </Field>
                </div>
                <button type="submit" className="btn btn-primary mt-7 w-full sm:w-auto">
                  <span className="relative z-10 flex items-center gap-2">
                    Write the email
                    <Send size={15} />
                  </span>
                </button>
                <p className="mt-4 text-[12px] text-white/50">
                  This opens a ready-to-send draft in your email app.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
