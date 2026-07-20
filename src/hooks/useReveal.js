import { useEffect, useRef, useState } from "react";

/**
 * Reveals an element once it scrolls into view.
 * Uses IntersectionObserver (no dependencies) and unobserves after the first hit
 * so animations only play once — keeping scroll performance smooth.
 */
export function useReveal(options = {}) {
  const { threshold = 0.15, rootMargin = "0px 0px -60px 0px", once = true } =
    options;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, visible];
}

export default useReveal;
