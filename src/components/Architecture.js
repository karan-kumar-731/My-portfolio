import React from "react";
import {
  FaReact,
  FaAndroid,
  FaServer,
  FaDatabase,
  FaLock,
  FaLayerGroup,
  FaExchangeAlt,
} from "react-icons/fa";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

const LAYERS = [
  {
    title: "Client Layer",
    icon: <FaReact />,
    color: "from-cyan-400/20 to-blue-500/20 text-accent-cyan",
    items: ["React Web Portals", "Android App", "Responsive UI"],
  },
  {
    title: "API Gateway & Auth",
    icon: <FaLock />,
    color: "from-brand-500/20 to-indigo-500/20 text-brand-300",
    items: ["JWT Authentication", "RBAC Authorization", "REST APIs"],
  },
  {
    title: "Application Layer",
    icon: <FaServer />,
    color: "from-violet-500/20 to-fuchsia-500/20 text-accent-violet",
    items: ["Spring Boot / Node.js", "Business Logic", "Tenant Resolver"],
  },
  {
    title: "Data Layer",
    icon: <FaDatabase />,
    color: "from-emerald-400/20 to-teal-500/20 text-emerald-300",
    items: ["PostgreSQL + Prisma", "Tenant Isolation", "Optimized Queries"],
  },
];

const PRINCIPLES = [
  {
    icon: <FaLayerGroup />,
    title: "Multi-Tenant Isolation",
    text: "One deployment, many tenants — each school's data stays logically isolated and secure.",
  },
  {
    icon: <FaLock />,
    title: "Security by Design",
    text: "Stateless JWT auth and role-based access enforced at every API boundary.",
  },
  {
    icon: <FaExchangeAlt />,
    title: "Clean REST Contracts",
    text: "Predictable, versionable REST APIs that keep frontend, mobile, and services decoupled.",
  },
];

const Architecture = () => (
  <section id="architecture" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="System Design"
      title="Architecture"
      subtitle="How a single SkoolPilot deployment serves many schools — layered, secure, and horizontally scalable."
    />

    {/* Layered flow */}
    <Reveal className="glass gradient-border rounded-3xl p-6 sm:p-8">
      <div className="grid gap-4 lg:grid-cols-4">
        {LAYERS.map((layer, i) => (
          <div key={layer.title} className="relative">
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/40">
              <span
                className={`mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${layer.color}`}
              >
                {layer.icon}
              </span>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
                {layer.title}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {layer.items.map((it) => (
                  <li key={it} className="text-sm text-slate-400">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
            {/* Connector arrow */}
            {i < LAYERS.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-brand-400/60 lg:block"
              >
                <FaExchangeAlt />
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
        <FaAndroid className="text-emerald-400" /> Android + Web clients share
        the same secured API surface
      </div>
    </Reveal>

    {/* Principles */}
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {PRINCIPLES.map((p, i) => (
        <Reveal
          key={p.title}
          delay={i * 90}
          className="glass card-hover rounded-2xl p-6"
        >
          <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-violet/20 text-brand-300">
            {p.icon}
          </span>
          <h3 className="text-base font-semibold text-white">{p.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            {p.text}
          </p>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Architecture;
