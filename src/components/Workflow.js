import React from "react";
import {
  FaLightbulb,
  FaDraftingCompass,
  FaCode,
  FaVial,
  FaRocket,
  FaSyncAlt,
} from "react-icons/fa";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

const STEPS = [
  {
    icon: <FaLightbulb />,
    title: "Discover",
    text: "Clarify the problem, users, and constraints before writing a line of code.",
  },
  {
    icon: <FaDraftingCompass />,
    title: "Design",
    text: "Model the data, define REST contracts, and plan multi-tenant, secure architecture.",
  },
  {
    icon: <FaCode />,
    title: "Build",
    text: "Ship clean, layered Spring Boot / Node services and reusable React components.",
  },
  {
    icon: <FaVial />,
    title: "Validate",
    text: "Test flows, verify RBAC boundaries, and handle edge cases and errors gracefully.",
  },
  {
    icon: <FaRocket />,
    title: "Deploy",
    text: "Package and deploy to Render & Vercel over CI, resolving CORS and env config.",
  },
  {
    icon: <FaSyncAlt />,
    title: "Iterate",
    text: "Gather feedback from real usage and improve — AI-assisted, always shipping.",
  },
];

const Workflow = () => (
  <section id="workflow" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="How I Work"
      title="Development Workflow"
      subtitle="A repeatable, product-minded process that takes ideas from whiteboard to live production."
    />

    <div className="relative">
      <div className="absolute left-0 top-8 hidden h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent lg:block" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal
            key={s.title}
            delay={i * 70}
            className="glass card-hover group relative rounded-2xl p-6"
          >
            <div className="flex items-center gap-3">
              <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-violet text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                {s.icon}
              </span>
              <span className="font-mono text-xs text-slate-500">
                0{i + 1}
              </span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">
              {s.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              {s.text}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Workflow;
