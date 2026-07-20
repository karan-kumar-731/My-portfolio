import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaArrowRight, FaRocket } from "react-icons/fa";
import { PROFILE, HERO_STATS } from "../data/site";

/* Rotating role with a typewriter effect — a signature portfolio micro-interaction. */
const useTypewriter = (words, speed = 90, pause = 1600) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            deleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1)
          );
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
};

const Hero = () => {
  const role = useTypewriter(PROFILE.roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Animated backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-grid bg-grid-faint [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_75%)]" />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl animate-float-slow" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-accent-cyan/10 blur-3xl animate-float" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-violet/15 blur-3xl animate-float-slow" />
      </div>

      <div className="section grid items-center gap-12 lg:grid-cols-[1.15fr,0.85fr]">
        <div>
          <p className="mb-5 inline-flex animate-fade-in items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for full-time & freelance roles
          </p>

          <h1 className="animate-fade-up font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl md:text-6xl">
            Hi, I'm <span className="gradient-text">Karan Kumar</span>
          </h1>

          <div className="mt-4 flex min-h-[2.5rem] items-center text-xl font-semibold text-slate-200 sm:text-2xl md:text-3xl">
            <span aria-live="polite">{role}</span>
            <span className="ml-1 inline-block h-7 w-[3px] animate-blink bg-brand-400 sm:h-8" />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View My Work <FaArrowRight className="text-xs" />
            </a>
            <a href="#contact" className="btn-ghost">
              Get in Touch
            </a>
            <a
              href={PROFILE.products}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <FaRocket className="text-xs" /> Live Products
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-400/40 hover:text-white"
            >
              <FaGithub />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-brand-400/40 hover:text-brand-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Terminal / code card */}
        <div className="animate-scale-in">
          <div className="gradient-border rounded-2xl">
            <div className="rounded-2xl bg-ink-900/80 p-5 shadow-card backdrop-blur-xl">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-500">
                  developer.java
                </span>
              </div>
              <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-slate-300">
                <code>
                  {`@Component
public class Karan {
  String role   = `}
                  <span className="text-accent-cyan">"Software Engineer"</span>
                  {`;
  String stack  = `}
                  <span className="text-accent-cyan">"Spring Boot + React"</span>
                  {`;
  String focus  = `}
                  <span className="text-accent-cyan">"SaaS · AI · Cloud"</span>
                  {`;

  public String build() {
    return `}
                  <span className="text-brand-300">"scalable products"</span>
                  {`;
  }
}`}
                </code>
              </pre>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            {HERO_STATS.map((s, i) => (
              <div
                key={s.label}
                className="glass rounded-xl p-4 animate-fade-up"
                style={{ animationDelay: `${200 + i * 90}ms` }}
              >
                <div className="font-display text-2xl font-bold text-white">
                  {s.value}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-white md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/20 p-1">
          <span className="h-2 w-1 animate-float rounded-full bg-slate-400" />
        </span>
      </a>
    </section>
  );
};

export default Hero;
