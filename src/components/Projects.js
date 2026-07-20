import React from "react";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaCheck,
  FaGraduationCap,
  FaRobot,
  FaUsersCog,
  FaArrowRight,
} from "react-icons/fa";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import { HERO_PROJECT, PROJECTS } from "../data/projects";

const ICONS = [<FaRobot />, <FaUsersCog />];

const Projects = () => (
  <section id="projects" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="Selected Work"
      title="Featured Projects"
      subtitle="Production platforms and applied-AI systems — built end to end and deployed live."
    />

    {/* Hero project */}
    <Reveal className="gradient-border card-hover group mb-8 overflow-hidden rounded-3xl">
      <div className="relative rounded-3xl bg-ink-900/70 p-7 backdrop-blur-xl sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-600/20 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
        />
        <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-violet text-xl text-white shadow-glow">
                <FaGraduationCap />
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {HERO_PROJECT.status}
              </span>
              {HERO_PROJECT.context && (
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-400">
                  {HERO_PROJECT.context}
                </span>
              )}
            </div>

            <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
              {HERO_PROJECT.title}
            </h3>
            <p className="mt-1 text-lg font-medium gradient-text">
              {HERO_PROJECT.subtitle}
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-400">
              {HERO_PROJECT.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={HERO_PROJECT.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <FaExternalLinkAlt className="text-xs" /> Live Website
              </a>
              <a
                href={HERO_PROJECT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <FaGithub /> GitHub
              </a>
            </div>
          </div>

          <div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {HERO_PROJECT.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-300"
                >
                  <FaCheck className="mt-0.5 shrink-0 text-brand-400" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-6">
          {HERO_PROJECT.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Reveal>

    {/* Secondary projects */}
    <div className="grid gap-6 md:grid-cols-2">
      {PROJECTS.map((proj, i) => (
        <Reveal
          key={proj.title}
          delay={i * 100}
          className="glass card-hover group flex flex-col rounded-2xl p-6 sm:p-7"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-cyan/20 text-lg text-brand-300 transition-transform duration-300 group-hover:scale-110">
              {ICONS[i % ICONS.length]}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-400">
              {proj.tag}
            </span>
          </div>

          <h3 className="text-xl font-semibold text-white">{proj.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            {proj.description}
          </p>

          <ul className="mt-4 space-y-2">
            {proj.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 text-sm text-slate-300"
              >
                <FaCheck className="mt-0.5 shrink-0 text-accent-cyan" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            {proj.stack.map((s) => (
              <span
                key={s}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-xs text-slate-400"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-6 flex gap-4 border-t border-white/10 pt-4">
            {proj.live && (
              <a
                href={proj.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <FaExternalLinkAlt className="text-xs" /> Live
              </a>
            )}
            {proj.github && (
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <FaGithub /> Code
              </a>
            )}
          </div>
        </Reveal>
      ))}
    </div>

    <Reveal delay={120} className="mt-10 text-center">
      <a
        href="https://github.com/karan-kumar-731"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-white"
      >
        View more on GitHub <FaArrowRight className="text-xs" />
      </a>
    </Reveal>
  </section>
);

export default Projects;
