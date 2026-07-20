import React from "react";
import { FaBriefcase, FaCheckCircle } from "react-icons/fa";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

const EXPERIENCE = [
  {
    role: "Full-Stack Developer",
    company: "Corot Systems Pvt. Ltd.",
    period: "Dec 2025 — Present",
    type: "Lucknow, India · Full-time",
    points: [
      "Engineer core modules of a large-scale, multi-tenant School ERP — admissions, attendance, fee collection, exam results, and timetable scheduling — across multiple interconnected workflows.",
      "Design and implement Java Spring Boot REST APIs backed by PostgreSQL, applying complex SQL joins, relational data modeling, and RBAC to secure multi-role access.",
      "Build responsive, production-grade UI in React.js and TypeScript, owning the full deployment lifecycle end to end.",
      "Package React builds and Spring Boot JARs and deploy to production Linux servers over SSH (MobaXterm), resolving CORS and environment configuration issues.",
      "Adopt AI-assisted development (Claude, GitHub Copilot, Cursor) to raise delivery velocity while expanding into Go (Gin) for microservices.",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Pragyavani Solutions LLP",
    period: "Mar 2025 — May 2025",
    type: "Lucknow, India · Internship",
    points: [
      "Built a full-stack CRM/HRMS platform (React.js, Node.js, Express.js, MySQL, MongoDB) managing employee records, client interactions, vendor details, and task assignments; deployed on IIS Server.",
      "Implemented RBAC for Admin, Employee, and Vendor roles across the platform.",
      "Shipped client-facing deliverables, including school websites and a cold-storage management system.",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="Career"
      title="Experience"
      subtitle="Building and shipping real products — with measurable impact for the teams and users who rely on them."
    />

    <div className="relative mx-auto max-w-3xl">
      {/* Timeline spine */}
      <div className="absolute left-4 top-2 hidden h-full w-px bg-gradient-to-b from-brand-500/60 via-accent-violet/40 to-transparent sm:block" />

      <div className="space-y-8">
        {EXPERIENCE.map((job, i) => (
          <Reveal
            key={job.company}
            delay={i * 100}
            className="relative sm:pl-14"
          >
            {/* Node */}
            <span className="absolute left-0 top-1.5 hidden h-9 w-9 place-items-center rounded-full border border-brand-400/40 bg-ink-900 text-brand-300 shadow-glow sm:grid">
              <FaBriefcase className="text-xs" />
            </span>

            <div className="glass card-hover rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-white sm:text-xl">
                    {job.role}
                  </h3>
                  <p className="mt-0.5 font-medium text-brand-300">
                    {job.company}
                  </p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-400">
                  {job.period}
                </span>
              </div>

              <span className="mt-2 inline-block text-xs uppercase tracking-wide text-accent-cyan/80">
                {job.type}
              </span>

              <ul className="mt-4 space-y-3">
                {job.points.map((p, idx) => (
                  <li key={idx} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <FaCheckCircle className="mt-1 shrink-0 text-brand-400/80" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
