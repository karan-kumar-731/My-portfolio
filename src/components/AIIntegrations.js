import React from "react";
import {
  FaBrain,
  FaSearch,
  FaComments,
  FaMagic,
  FaDatabase,
  FaRobot,
} from "react-icons/fa";
import { SiOpenai, SiClaude, SiFastapi } from "react-icons/si";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";

const CAPABILITIES = [
  {
    icon: <FaBrain />,
    title: "Retrieval-Augmented Generation",
    text: "Ground LLM responses in private data with a RAG pipeline — chunking, embeddings, and retrieval.",
  },
  {
    icon: <FaSearch />,
    title: "Vector & Semantic Search",
    text: "Meaning-based search over knowledge bases using vector embeddings instead of keyword matching.",
  },
  {
    icon: <FaMagic />,
    title: "Prompt Engineering",
    text: "Structured prompts, guardrails, and context windows tuned for accurate, on-brand answers.",
  },
  {
    icon: <FaComments />,
    title: "Conversation Memory",
    text: "Multi-turn context so assistants remember the thread and stay coherent across a session.",
  },
  {
    icon: <FaDatabase />,
    title: "Knowledge Base Integration",
    text: "Connect enterprise docs and data sources as a live, queryable source of truth.",
  },
  {
    icon: <FaRobot />,
    title: "LLM Integration",
    text: "Wire models into products via FastAPI services with streaming and robust error handling.",
  },
];

const AIIntegrations = () => (
  <section id="ai" className="relative scroll-mt-24 py-24">
    <div className="section">
      <SectionHeader
        eyebrow="Applied AI"
        title="AI Integrations"
        subtitle="Turning large language models into reliable product features — grounded, contextual, and production-ready."
      />

      <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
        {[
          { label: "OpenAI", icon: <SiOpenai /> },
          { label: "Claude", icon: <SiClaude color="#d97757" /> },
          { label: "FastAPI", icon: <SiFastapi color="#05998b" /> },
        ].map((t) => (
          <Reveal
            key={t.label}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200"
          >
            <span className="text-lg">{t.icon}</span> {t.label}
          </Reveal>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((c, i) => (
          <Reveal
            key={c.title}
            delay={i * 70}
            className="glass card-hover group relative overflow-hidden rounded-2xl p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent-violet/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            />
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent-violet/25 to-accent-cyan/25 text-xl text-accent-violet transition-transform duration-300 group-hover:scale-110">
              {c.icon}
            </span>
            <h3 className="text-base font-semibold text-white">{c.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              {c.text}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default AIIntegrations;
