"use client";

import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import type { IconComponent } from "./ui/types";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import TimelineCard from "./TimelineCard";

const careerData = [
  {
    role: "Full Stack Developer",
    company: "Preesoft",
    location: "Lahore, Pakistan",
    period: "Present",
    logo: "/assets/preesoft.png",
    description:
      "Building multi-tenant SaaS across NestJS, Express and React: tenancy and auth, billing and invoicing, documents and realtime features.",
  },
];

const educationData = [
  {
    title: "BS Computer Science",
    subtitle: "Virtual University of Pakistan",
    period: "In progress",
  },
];

function Column({
  icon: Icon,
  label,
  children,
  delay,
}: {
  icon: IconComponent;
  label: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="mb-7 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-cyan-400/[0.08]">
          <Icon size={15} className="text-cyan-300" />
        </span>
        <h3 className="font-display text-base font-semibold tracking-tight text-white">
          {label}
        </h3>
        <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
      </div>
      <ol className="relative">{children}</ol>
    </Reveal>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Journey"
          title="Where I work and"
          accent="what I study"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
          <Column icon={Briefcase} label="Experience" delay={0}>
            {careerData.map((item, i) => (
              <TimelineCard
                key={item.company}
                index={i}
                title={item.role}
                subtitle={item.company}
                location={item.location}
                period={item.period}
                logo={item.logo}
                description={item.description}
                isFirst={i === 0}
                isLast={i === careerData.length - 1}
              />
            ))}
          </Column>

          <Column icon={GraduationCap} label="Education" delay={0.12}>
            {educationData.map((item, i) => (
              <TimelineCard
                key={item.title}
                index={i}
                title={item.title}
                subtitle={item.subtitle}
                period={item.period}
                isFirst={i === 0}
                isLast={i === educationData.length - 1}
              />
            ))}
          </Column>
        </div>
      </div>
    </section>
  );
}
