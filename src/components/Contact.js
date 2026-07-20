import React from "react";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import { PROFILE } from "../data/site";

const CHANNELS = [
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
  },
  {
    icon: <FaPhoneAlt />,
    label: "Phone",
    value: PROFILE.phone,
    href: `tel:${PROFILE.phoneHref}`,
  },
  {
    icon: <FaLinkedin />,
    label: "LinkedIn",
    value: "in/karan-kumar",
    href: PROFILE.linkedin,
    external: true,
  },
  {
    icon: <FaGithub />,
    label: "GitHub",
    value: "karan-kumar-731",
    href: PROFILE.github,
    external: true,
  },
];

const Contact = () => (
  <section id="contact" className="section scroll-mt-24 py-24">
    <SectionHeader
      eyebrow="Get in Touch"
      title="Let's build something great"
      subtitle="Open to Java Backend, Spring Boot, and Full-Stack roles at product companies — and to interesting freelance work."
    />

    <Reveal className="mx-auto max-w-4xl">
      <div className="gradient-border overflow-hidden rounded-3xl">
        <div className="relative rounded-3xl bg-ink-900/70 p-7 backdrop-blur-xl sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-600/20 blur-3xl"
          />
          <div className="grid gap-8 md:grid-cols-2">
            {CHANNELS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-white/[0.06]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-violet/20 text-lg text-brand-300 transition-transform duration-300 group-hover:scale-110">
                  {c.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wide text-slate-500">
                    {c.label}
                  </span>
                  <span className="block truncate font-medium text-slate-200 group-hover:text-white">
                    {c.value}
                  </span>
                </span>
                <FaArrowRight className="ml-auto text-xs text-slate-600 transition-all group-hover:translate-x-1 group-hover:text-brand-300" />
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-center">
            <p className="flex items-center gap-2 text-sm text-slate-400">
              <FaMapMarkerAlt className="text-brand-300" /> {PROFILE.location}
            </p>
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              <FaEnvelope className="text-xs" /> Send me an email
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);

export default Contact;
