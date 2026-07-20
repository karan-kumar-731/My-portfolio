import React from "react";
import { FaGithub, FaCodeBranch, FaStar, FaArrowRight } from "react-icons/fa";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import { PROFILE } from "../data/site";

const STATS = [
  { label: "Public Repositories", value: "20+", icon: <FaCodeBranch /> },
  { label: "Production Deployments", value: "4", icon: <FaStar /> },
  { label: "Primary Languages", value: "Java · TS · Go", icon: <FaGithub /> },
  { label: "Focus", value: "Backend · SaaS · AI", icon: <FaStar /> },
];

const LANGS = [
  { name: "Java", pct: 34, color: "#e76f00" },
  { name: "TypeScript", pct: 26, color: "#3178c6" },
  { name: "JavaScript", pct: 20, color: "#f7df1e" },
  { name: "Go", pct: 12, color: "#00add8" },
  { name: "Python", pct: 8, color: "#3776ab" },
];

const GitHubStats = () => (
  <section id="github" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="Open Source"
      title="GitHub Statistics"
      subtitle="An active builder — shipping code across backend services, full-stack apps, and AI experiments."
    />

    <div className="grid gap-6 lg:grid-cols-[1fr,1fr]">
      <div className="grid grid-cols-2 gap-4">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 70}
            className="glass card-hover rounded-2xl p-5"
          >
            <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-violet/20 text-brand-300">
              {s.icon}
            </span>
            <div className="font-display text-xl font-bold text-white">
              {s.value}
            </div>
            <div className="mt-0.5 text-xs text-slate-400">{s.label}</div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120} className="glass gradient-border rounded-2xl p-6 sm:p-7">
        <h3 className="mb-5 text-base font-semibold text-white">
          Most Used Languages
        </h3>
        <div className="space-y-4">
          {LANGS.map((l) => (
            <div key={l.name}>
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="text-slate-300">{l.name}</span>
                <span className="text-slate-500">{l.pct}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ width: `${l.pct}%`, backgroundColor: l.color }}
                />
              </div>
            </div>
          ))}
        </div>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-white"
        >
          <FaGithub /> Visit my GitHub <FaArrowRight className="text-xs" />
        </a>
      </Reveal>
    </div>
  </section>
);

export default GitHubStats;
