import React from "react";
import {
  FaExternalLinkAlt,
  FaRocket,
  FaServer,
  FaGlobe,
  FaCircle,
} from "react-icons/fa";
import { SiVercel, SiRender } from "react-icons/si";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import { PROFILE } from "../data/site";

const DEPLOYMENTS = [
  {
    name: "Products Platform",
    url: PROFILE.products,
    host: "Vercel",
    hostIcon: <SiVercel />,
    type: "Frontend",
  },
  {
    name: "Portfolio",
    url: PROFILE.portfolio,
    host: "Vercel",
    hostIcon: <SiVercel />,
    type: "Frontend",
  },
  {
    name: "SkoolPilot Web",
    url: "https://personal-project-ynup.vercel.app/",
    host: "Vercel",
    hostIcon: <SiVercel />,
    type: "React SPA",
  },
  {
    name: "SkoolPilot API",
    url: "https://personal-project-ynup.vercel.app/",
    host: "Render",
    hostIcon: <SiRender />,
    type: "Spring Boot",
  },
];

const FeaturedProducts = () => (
  <section id="products" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="Shipped & Live"
      title="Featured Products & Production Deployments"
      subtitle="Everything I build runs in production — real URLs, real users, deployed on modern cloud infrastructure."
    />

    <div className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
      {/* Featured product */}
      <Reveal className="gradient-border card-hover group overflow-hidden rounded-3xl">
        <div className="relative flex h-full flex-col rounded-3xl bg-ink-900/70 p-7 backdrop-blur-xl sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-accent-cyan/15 blur-3xl"
          />
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-cyan text-xl text-white shadow-glow">
            <FaRocket />
          </span>
          <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
            Personal Products Platform
          </h3>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-400">
            A live, deployed products showcase built and maintained end to end —
            demonstrating full-stack delivery from UI to cloud hosting with a
            production URL anyone can visit.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["React", "Vercel", "Responsive", "Production"].map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
          <a
            href={PROFILE.products}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-7 w-fit"
          >
            <FaGlobe className="text-xs" /> Visit Live Product
            <FaExternalLinkAlt className="text-[10px]" />
          </a>
        </div>
      </Reveal>

      {/* Deployments list */}
      <Reveal delay={120} className="glass rounded-3xl p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-violet/20 text-brand-300">
            <FaServer />
          </span>
          <h3 className="text-lg font-semibold text-white">
            Live Production Deployments
          </h3>
        </div>

        <ul className="divide-y divide-white/5">
          {DEPLOYMENTS.map((d) => (
            <li key={d.name}>
              <a
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 py-3.5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FaCircle className="text-[8px] text-emerald-400 animate-pulse" />
                  <div>
                    <div className="text-sm font-medium text-slate-200 transition-colors group-hover:text-white">
                      {d.name}
                    </div>
                    <div className="text-xs text-slate-500">{d.type}</div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-400">
                  {d.hostIcon} {d.host}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] px-4 py-3 text-xs text-emerald-200/90">
          All services report healthy · CI-driven builds on push
        </div>
      </Reveal>
    </div>
  </section>
);

export default FeaturedProducts;
