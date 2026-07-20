import React from "react";
import {
  FaJava,
  FaNodeJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaTerminal,
  FaCode,
  FaServer,
  FaLaptopCode,
  FaCloud,
  FaTools,
  FaRobot,
  FaBrain,
  FaLinux,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiFastapi,
  SiNextdotjs,
  SiSupabase,
  SiRender,
  SiVercel,
  SiCloudinary,
  SiIntellijidea,
  SiOpenai,
  SiClaude,
  SiPostgresql,
  SiExpress,
  SiPostman,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiBootstrap,
  SiJavascript,
  SiTypescript,
  SiGo,
  SiMui,
  SiPrisma,
  SiGithubcopilot,
} from "react-icons/si";
import { TbApi, TbBrandVscode, TbVectorTriangle } from "react-icons/tb";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

const CATEGORIES = [
  {
    label: "Languages",
    icon: <FaCode />,
    items: [
      { name: "Java", icon: <FaJava color="#e76f00" /> },
      { name: "TypeScript", icon: <SiTypescript color="#3178c6" /> },
      { name: "JavaScript", icon: <SiJavascript color="#f7df1e" /> },
      { name: "Go (Golang)", icon: <SiGo color="#00add8" /> },
      { name: "SQL", icon: <FaDatabase color="#38bdf8" /> },
    ],
  },
  {
    label: "Backend",
    icon: <FaServer />,
    items: [
      { name: "Spring Boot", icon: <SiSpringboot color="#6db33f" /> },
      { name: "REST API Design", icon: <TbApi color="#818cf8" /> },
      { name: "Node.js", icon: <FaNodeJs color="#3c873a" /> },
      { name: "Express", icon: <SiExpress color="#cbd5e1" /> },
      { name: "FastAPI", icon: <SiFastapi color="#05998b" /> },
      { name: "Gin (Go)", icon: <SiGo color="#00add8" /> },
    ],
  },
  {
    label: "Frontend",
    icon: <FaLaptopCode />,
    items: [
      { name: "React", icon: <FaReact color="#61dbfb" /> },
      { name: "Next.js", icon: <SiNextdotjs color="#ffffff" /> },
      { name: "Tailwind", icon: <SiTailwindcss color="#38bdf8" /> },
      { name: "Material UI", icon: <SiMui color="#007fff" /> },
      { name: "Bootstrap", icon: <SiBootstrap color="#7952b3" /> },
      { name: "HTML5", icon: <FaHtml5 color="#e34f26" /> },
      { name: "CSS3", icon: <FaCss3Alt color="#1572b6" /> },
    ],
  },
  {
    label: "Databases",
    icon: <FaDatabase />,
    items: [
      { name: "PostgreSQL", icon: <SiPostgresql color="#4169e1" /> },
      { name: "MongoDB", icon: <SiMongodb color="#4db33d" /> },
      { name: "MySQL", icon: <SiMysql color="#00618a" /> },
      { name: "Prisma ORM", icon: <SiPrisma color="#cbd5e1" /> },
      { name: "Supabase", icon: <SiSupabase color="#3ecf8e" /> },
      { name: "Neon", icon: <FaDatabase color="#00e599" /> },
    ],
  },
  {
    label: "Cloud & DevOps",
    icon: <FaCloud />,
    items: [
      { name: "Render", icon: <SiRender color="#cbd5e1" /> },
      { name: "Vercel", icon: <SiVercel color="#ffffff" /> },
      { name: "Cloudinary", icon: <SiCloudinary color="#3448c5" /> },
      { name: "Linux / SSH", icon: <FaLinux color="#f0c040" /> },
      { name: "CI/CD", icon: <FaTools color="#94a3b8" /> },
    ],
  },
  {
    label: "Tools",
    icon: <FaTools />,
    items: [
      { name: "Git", icon: <FaGitAlt color="#f34f29" /> },
      { name: "GitHub", icon: <FaGithub color="#ffffff" /> },
      { name: "Postman", icon: <SiPostman color="#ff6c37" /> },
      { name: "VS Code", icon: <TbBrandVscode color="#0098ff" /> },
      { name: "IntelliJ", icon: <SiIntellijidea color="#fe315d" /> },
      { name: "MobaXterm", icon: <FaTerminal color="#94a3b8" /> },
    ],
  },
  {
    label: "AI / Integration",
    icon: <FaBrain />,
    items: [
      { name: "LLM Integration", icon: <FaRobot color="#a855f7" /> },
      { name: "RAG", icon: <FaBrain color="#22d3ee" /> },
      { name: "Vector Search", icon: <TbVectorTriangle color="#818cf8" /> },
      { name: "Prompt Engineering", icon: <FaMagicSafe /> },
      { name: "Claude", icon: <SiClaude color="#d97757" /> },
      { name: "ChatGPT", icon: <SiOpenai color="#ffffff" /> },
      { name: "GitHub Copilot", icon: <SiGithubcopilot color="#cbd5e1" /> },
    ],
  },
];

// Small inline fallback so we don't depend on a specific fa6 export.
function FaMagicSafe() {
  return <span className="text-accent-violet">✦</span>;
}

const Skills = () => (
  <section id="skills" className="relative scroll-mt-24 py-24">
    <div className="section">
      <SectionHeader
        eyebrow="Tech Stack"
        title="Skills & Technologies"
        subtitle="A pragmatic toolkit spanning Java/Spring Boot backends, modern TypeScript frontends, relational data, cloud, and applied AI."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat, i) => (
          <Reveal
            key={cat.label}
            delay={i * 70}
            className="glass card-hover group rounded-2xl p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-violet/20 text-brand-300">
                {cat.icon}
              </span>
              <h3 className="text-lg font-semibold text-white">{cat.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {cat.items.map((item) => (
                <span
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-white/[0.06] hover:text-white"
                >
                  <span className="text-base">{item.icon}</span>
                  {item.name}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
