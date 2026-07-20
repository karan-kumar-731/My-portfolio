import React from "react";
import {
  FaServer,
  FaRobot,
  FaAndroid,
  FaLayerGroup,
  FaCloud,
  FaDatabase,
} from "react-icons/fa";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import { PROFILE } from "../data/site";

const HIGHLIGHTS = [
  {
    icon: <FaServer />,
    title: "Java Backend Engineering",
    text: "Spring Boot services with layered architecture, JWT-secured RBAC, and 20+ REST APIs powering real products.",
  },
  {
    icon: <FaLayerGroup />,
    title: "Multi-Tenant SaaS",
    text: "Designed tenant-isolated data models so a single deployment serves many schools with independent data.",
  },
  {
    icon: <FaRobot />,
    title: "AI Integration",
    text: "Shipped RAG + semantic search chatbots on FastAPI with LLM prompt engineering and conversation memory.",
  },
  {
    icon: <FaAndroid />,
    title: "Android Development",
    text: "Built companion mobile apps so parents, teachers, and admins access the platform on the go.",
  },
  {
    icon: <FaDatabase />,
    title: "PostgreSQL & Data",
    text: "Modeled relational schemas with indexing and query optimization on PostgreSQL, Neon, and MongoDB.",
  },
  {
    icon: <FaCloud />,
    title: "Cloud Deployment",
    text: "Ship end-to-end on Render and Vercel with environment config, CI-driven builds, and live production URLs.",
  },
];

const About = () => (
  <section id="about" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="About Me"
      title="Engineering products, not just features"
      subtitle="A Software Engineer focused on backend depth and full-stack delivery."
    />

    <div className="grid gap-10 lg:grid-cols-[1fr,1.1fr] lg:items-start">
      <Reveal className="glass gradient-border rounded-2xl p-7 sm:p-8">
        <p className="text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
          I'm <strong className="text-white">Karan Kumar</strong>, a{" "}
          <strong className="text-white">Software Engineer</strong> and{" "}
          <strong className="text-white">Java Backend Developer</strong> with
          production experience shipping full-stack products end to end.
          Currently at{" "}
          <strong className="text-white">Corot Systems</strong>, I engineer a
          large-scale, <strong className="text-white">multi-tenant School ERP</strong>{" "}
          in <strong className="text-white">Spring Boot</strong> and{" "}
          <strong className="text-white">React</strong> — owning REST API design,
          PostgreSQL data modeling, RBAC/JWT security, and production deployment.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-[1.05rem]">
          Independently, I architected and launched{" "}
          <strong className="text-slate-200">SkoolPilot</strong> — a{" "}
          <strong className="text-slate-200">multi-tenant School ERP SaaS</strong>{" "}
          live with real schools, complete with admin, teacher, parent, and
          student portals and a companion{" "}
          <strong className="text-slate-200">Android app</strong>. Across both,
          I design <strong className="text-slate-200">multi-tenant architecture</strong>,
          clean <strong className="text-slate-200">REST APIs</strong>, and
          JWT-based <strong className="text-slate-200">RBAC</strong> over{" "}
          <strong className="text-slate-200">PostgreSQL</strong>, integrate{" "}
          <strong className="text-slate-200">AI/LLM</strong> features (RAG,
          vector &amp; semantic search), and handle{" "}
          <strong className="text-slate-200">cloud deployment</strong> so every
          project runs live in production — not just on localhost.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3 text-sm">
          {[
            ["Name", PROFILE.name],
            ["Location", PROFILE.location],
            ["Experience", "1+ Years"],
            ["Availability", "Open to work"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-white/10 p-3">
              <div className="text-xs uppercase tracking-wide text-slate-500">
                {k}
              </div>
              <div className="mt-1 font-medium text-slate-200">{v}</div>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {HIGHLIGHTS.map((h, i) => (
          <Reveal
            key={h.title}
            delay={i * 70}
            className="glass card-hover group rounded-2xl p-5"
          >
            <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-violet/20 text-lg text-brand-300 transition-transform duration-300 group-hover:scale-110">
              {h.icon}
            </div>
            <h3 className="text-base font-semibold text-white">{h.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              {h.text}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default About;
