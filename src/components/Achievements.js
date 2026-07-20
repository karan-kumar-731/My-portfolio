import React from "react";
import {
  FaTrophy,
  FaSchool,
  FaRocket,
  FaRobot,
  FaGraduationCap,
} from "react-icons/fa";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

const ACHIEVEMENTS = [
  {
    icon: <FaSchool />,
    title: "Shipped SaaS used by real schools",
    text: "Independently architected and launched SkoolPilot, a multi-tenant School ERP now live with real institutions.",
  },
  {
    icon: <FaRocket />,
    title: "Full production ownership",
    text: "Own the complete lifecycle — REST API design, PostgreSQL modeling, RBAC/JWT security, and deployment to live servers.",
  },
  {
    icon: <FaRobot />,
    title: "Enterprise AI delivery",
    text: "Built a RAG-powered AI chatbot for Orbis Financial, grounding LLM responses in domain-specific financial data.",
  },
  {
    icon: <FaTrophy />,
    title: "Cross-stack range",
    text: "Delivered across Java/Spring Boot, TypeScript/React, Go (Gin), and Python/FastAPI — backend depth with full-stack reach.",
  },
];

const Achievements = () => (
  <section id="achievements" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="Milestones"
      title="Achievements & Education"
      subtitle="Highlights that show impact, ownership, and the ability to ship real products."
    />

    <div className="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
      <div className="grid gap-4 sm:grid-cols-2">
        {ACHIEVEMENTS.map((a, i) => (
          <Reveal
            key={a.title}
            delay={i * 70}
            className="glass card-hover group rounded-2xl p-5"
          >
            <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-amber-400/20 to-brand-500/20 text-amber-300 transition-transform duration-300 group-hover:scale-110">
              {a.icon}
            </span>
            <h3 className="text-base font-semibold text-white">{a.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              {a.text}
            </p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120} className="glass gradient-border rounded-2xl p-6 sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-cyan/20 text-brand-300">
            <FaGraduationCap />
          </span>
          <h3 className="text-lg font-semibold text-white">Education</h3>
        </div>
        <div className="relative border-l border-white/10 pl-5">
          <span className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full bg-brand-400 shadow-glow" />
          <h4 className="text-base font-semibold text-white">
            B.Tech, Computer Science &amp; Engineering
          </h4>
          <p className="mt-1 text-sm text-brand-300">BNCET (AKTU)</p>
          <p className="mt-1 text-xs text-slate-500">2021 — 2025</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Built a strong foundation in data structures, databases, and
            software engineering — applied directly to shipping production SaaS.
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Achievements;
