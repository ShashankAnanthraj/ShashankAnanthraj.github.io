import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

import { useMediaQuery } from "../lib/hooks";

/** Desktop only: a faint light under the pointer that also catches nearby card borders. */
export default function Spotlight() {
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
  const reduced = useReducedMotion();
  return canHover && !reduced ? <SpotlightLayer /> : null;
}

function SpotlightLayer() {
  const ref = useRef(null);

  useEffect(() => {
    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      ref.current.style.opacity = "1";
      ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      // Read every position first, then write, to avoid layout thrashing.
      const edges = [...document.querySelectorAll("[data-edge-light]")].map((el) => [
        el, el.parentElement.getBoundingClientRect(),
      ]);
      edges.forEach(([el, r]) => {
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        el.style.opacity = "1";
        el.style.transform = `translate3d(${x - r.left}px, ${y - r.top}px, 0)`;
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(paint);
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      schedule();
    };
    const hide = () => {
      ref.current.style.opacity = "0";
      document.querySelectorAll("[data-edge-light]").forEach((el) => (el.style.opacity = "0"));
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.querySelectorAll("[data-edge-light]").forEach((el) => (el.style.opacity = "0"));
    };
  }, []);

  return (
    <div aria-hidden="true" className="spotlight">
      <i ref={ref} />
    </div>
  );
}
