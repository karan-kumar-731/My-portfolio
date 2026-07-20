import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";
import { PROFILE, NAV_LINKS } from "../data/site";

const Footer = () => (
  <footer className="border-t border-white/10 bg-ink-950/60 py-12">
    <div className="section">
      <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
        <div className="max-w-sm text-center md:text-left">
          <a
            href="#home"
            className="inline-flex items-center gap-2 font-display text-lg font-bold text-white"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-violet text-sm font-bold text-white">
              KK
            </span>
            Karan Kumar
          </a>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Software Engineer &amp; Java Backend Developer building production
            SaaS, REST APIs, and AI-powered features.
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-slate-400 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-400/40 hover:text-white"
          >
            <FaGithub />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-400/40 hover:text-brand-300"
          >
            <FaLinkedin />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-400/40 hover:text-white"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row">
        <span>
          &copy; {new Date().getFullYear()} Karan Kumar. All rights reserved.
        </span>
        <span className="flex items-center gap-4">
          <span>Built with React &amp; Tailwind CSS</span>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-brand-400/40 hover:text-white"
          >
            Top <FaArrowUp className="text-[10px]" />
          </a>
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
