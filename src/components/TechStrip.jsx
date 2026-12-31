import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";

import { TECH_STACK } from "../data";

/** Slow scrolling tech list. Stops off screen, on hover, or with its button. */
export default function TechStrip() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);

  const list = (hidden) => (
    <ul aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Tech stack"} className="tech-strip-list">
      {TECH_STACK.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  );

  return (
    <div ref={ref} data-running={inView && !paused} className="tech-strip">
      <div className="tech-strip-window">
        <div className="tech-strip-track">
          {list(false)}
          {list(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-label={paused ? "Play tech stack scrolling" : "Pause tech stack scrolling"}
        className="btn-icon tech-strip-toggle"
      >
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}
