import React from "react";
import { FaQuoteLeft, FaLinkedin } from "react-icons/fa";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import { PROFILE } from "../data/site";

// Placeholder cards — kept intentional and honest until real quotes are added.
const TESTIMONIALS = [
  {
    context: "Team Lead · Corot Systems",
    text: "Owns features end to end and ships production-grade backend and UI with minimal hand-holding.",
    pending: true,
  },
  {
    context: "Client · Enterprise AI Project",
    text: "Delivered a reliable, well-grounded AI assistant that fit our knowledge base and brand.",
    pending: true,
  },
  {
    context: "School Partner · SkoolPilot",
    text: "The platform streamlined attendance, fees, and results for our staff and parents.",
    pending: true,
  },
];

const Testimonials = () => (
  <section id="testimonials" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="Words"
      title="Testimonials"
      subtitle="Recommendations from teammates, clients, and partners — a few placeholders below while I collect verified quotes."
    />

    <div className="grid gap-5 md:grid-cols-3">
      {TESTIMONIALS.map((t, i) => (
        <Reveal
          key={t.context}
          delay={i * 90}
          className="glass card-hover relative rounded-2xl p-6"
        >
          <FaQuoteLeft className="mb-4 text-2xl text-brand-400/50" />
          <p className="text-sm leading-relaxed text-slate-300">"{t.text}"</p>
          <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-500/30 to-accent-violet/30 text-xs font-bold text-white">
              KK
            </span>
            <div>
              <div className="text-xs font-medium text-slate-300">
                {t.context}
              </div>
              {t.pending && (
                <div className="text-[11px] text-slate-500">
                  Verified quote coming soon
                </div>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </div>

    <Reveal delay={120} className="mt-8 text-center">
      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-white"
      >
        <FaLinkedin /> Connect on LinkedIn for a recommendation
      </a>
    </Reveal>
  </section>
);

export default Testimonials;
