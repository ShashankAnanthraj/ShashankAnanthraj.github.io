import { useEffect, useRef } from "react";

import { SECTIONS } from "../data";
import { GLOWS, GLOW_NAMES, glowWeights } from "../lib/glow";

// Written out in full: Tailwind drops class names it cannot find in the source.
const SPOTS = ["ambient-spot-a", "ambient-spot-b", "ambient-spot-c"];

/** One copy of every colour, stacked; only their opacity changes. */
function ColourStack({ className }) {
  return GLOW_NAMES.map((name) => (
    <i key={name} data-glow={name} className={className} style={{ "--glow": GLOWS[name].rgb, "--strength": GLOWS[name].strength, opacity: 0 }} />
  ));
}

/**
 * The page's lighting: three drifting glows fixed behind the content and an
 * LED strip along the top edge, both cross-fading to the current section's colour.
 */
export default function AmbientLight() {
  const backRef = useRef(null);
  const stripRef = useRef(null);

  useEffect(() => {
    const layers = [backRef, stripRef].flatMap((ref) => [...ref.current.querySelectorAll("[data-glow]")]);
    let frame = 0;

    const paint = () => {
      frame = 0;
      const stops = SECTIONS.flatMap(({ id, glow }) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (!rect) return [];
        const part = rect.height / glow.length;
        return glow.map((name, i) => ({
          glow: name,
          start: rect.top + part * i,
          end: rect.top + part * (i + 1),
        }));
      });
      const weights = glowWeights(stops, window.innerHeight / 2, window.innerHeight * 0.45);
      layers.forEach((el) => {
        const value = weights[el.dataset.glow].toFixed(3);
        if (el.style.opacity !== value) el.style.opacity = value;
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Expanding a card changes section positions without a scroll event.
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={backRef} aria-hidden="true" className="ambient">
        {SPOTS.map((spot) => (
          <div key={spot} className={`ambient-spot ${spot}`}>
            <ColourStack className="ambient-glow" />
          </div>
        ))}
      </div>
      <div ref={stripRef} aria-hidden="true" className="led-strip">
        <ColourStack className="led-colour" />
      </div>
    </>
  );
}
