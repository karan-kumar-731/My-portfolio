import React from "react";
import {
  FaJava,
  FaNodeJs,
  FaReact,
  FaGitAlt,
  FaHtml5,
  FaLinux,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiTypescript,
  SiJavascript,
  SiGo,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiNextdotjs,
  SiTailwindcss,
  SiFastapi,
  SiVercel,
  SiRender,
  SiOpenai,
  SiExpress,
} from "react-icons/si";

const TECHS = [
  { name: "Java", icon: <FaJava />, color: "#e76f00" },
  { name: "Spring Boot", icon: <SiSpringboot />, color: "#6db33f" },
  { name: "TypeScript", icon: <SiTypescript />, color: "#3178c6" },
  { name: "JavaScript", icon: <SiJavascript />, color: "#f7df1e" },
  { name: "Go", icon: <SiGo />, color: "#00add8" },
  { name: "React", icon: <FaReact />, color: "#61dbfb" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
  { name: "Node.js", icon: <FaNodeJs />, color: "#3c873a" },
  { name: "Express", icon: <SiExpress />, color: "#cbd5e1" },
  { name: "FastAPI", icon: <SiFastapi />, color: "#05998b" },
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "#4169e1" },
  { name: "Prisma", icon: <SiPrisma />, color: "#cbd5e1" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#4db33d" },
  { name: "Tailwind", icon: <SiTailwindcss />, color: "#38bdf8" },
  { name: "HTML5", icon: <FaHtml5 />, color: "#e34f26" },
  { name: "Vercel", icon: <SiVercel />, color: "#ffffff" },
  { name: "Render", icon: <SiRender />, color: "#cbd5e1" },
  { name: "OpenAI", icon: <SiOpenai />, color: "#ffffff" },
  { name: "Linux", icon: <FaLinux />, color: "#f0c040" },
  { name: "Git", icon: <FaGitAlt />, color: "#f34f29" },
];

const Row = ({ ariaHidden }) => (
  <div
    className="flex shrink-0 items-center gap-4 pr-4"
    aria-hidden={ariaHidden}
  >
    {TECHS.map((t) => (
      <span
        key={`${ariaHidden}-${t.name}`}
        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300"
      >
        <span className="text-lg" style={{ color: t.color }}>
          {t.icon}
        </span>
        {t.name}
      </span>
    ))}
  </div>
);

const TechMarquee = () => (
  <section
    aria-label="Technologies I work with"
    className="border-y border-white/5 bg-white/[0.015] py-10"
  >
    <p className="section mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
      Technologies I build with
    </p>
    <div className="group relative flex overflow-hidden mask-fade-x">
      <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
        <Row />
        <Row ariaHidden />
      </div>
    </div>
  </section>
);

export default TechMarquee;
