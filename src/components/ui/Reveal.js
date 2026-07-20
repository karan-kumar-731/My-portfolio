import React from "react";
import { useReveal } from "../../hooks/useReveal";

/**
 * Wrapper that fades + slides its children in on scroll.
 * `delay` (ms) staggers grids; `as` lets it render any element/tag.
 */
const Reveal = ({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  ...rest
}) => {
  const [ref, visible] = useReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
