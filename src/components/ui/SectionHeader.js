import React from "react";
import Reveal from "./Reveal";

const SectionHeader = ({ eyebrow, title, subtitle, align = "center" }) => (
  <div
    className={`mb-14 max-w-3xl ${
      align === "center" ? "mx-auto text-center" : "text-left"
    }`}
  >
    {eyebrow && (
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
    )}
    <Reveal delay={80}>
      <h2 className="section-title">{title}</h2>
    </Reveal>
    {subtitle && (
      <Reveal delay={140}>
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      </Reveal>
    )}
  </div>
);

export default SectionHeader;
