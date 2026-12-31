import { useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import ProjectCard from "./ProjectCard";

const RADIUS = 440;
const PERSPECTIVE = 1400;
const DRAG_PER_CARD = 340; // pixels of drag that bring the next card to the front

/** Places a card on the ring. `turn` counts cards rotated, so whole numbers are resting points. */
function RingCard({ project, index, count, turn, front, onPick }) {
  const angle = useTransform(turn, (t) => ((index - t) / count) * 2 * Math.PI);
  const transform = useTransform(angle, (a) => {
    // Depth is worked out here as a plain scale, so the ring still looks right
    // in browsers that paint 3D without hardware acceleration.
    const scale = PERSPECTIVE / (PERSPECTIVE + (1 - Math.cos(a)) * RADIUS);
    const x = Math.sin(a) * RADIUS * scale;
    return `translateX(${x}px) scale(${scale}) perspective(${PERSPECTIVE}px) rotateY(${Math.sin(a) * 38}deg)`;
  });
  const opacity = useTransform(angle, (a) => 0.12 + 0.88 * ((Math.cos(a) + 1) / 2) ** 1.6);
  const zIndex = useTransform(angle, (a) => Math.round(Math.cos(a) * 10) + 10);

  return (
    <motion.li style={{ transform, opacity, zIndex }} onClick={front ? undefined : onPick} className={`ring-card ${front ? "" : "cursor-pointer"}`}>
      <ProjectCard project={project} />
    </motion.li>
  );
}

/** 3D ring of project cards: drag it, use the arrow keys, or press the buttons. */
export default function ProjectRing({ projects }) {
  const count = projects.length;
  const reduced = useReducedMotion();
  const turn = useMotionValue(0);
  const [target, setTarget] = useState(0);
  const current = ((target % count) + count) % count;

  const goTo = (next) => {
    setTarget(next);
    if (reduced) turn.set(next);
    else animate(turn, next, { type: "spring", stiffness: 120, damping: 22 });
  };
  // Shortest way round to a card that was clicked.
  const pick = (index) => {
    let step = (index - current + count) % count;
    if (step > count / 2) step -= count;
    goTo(target + step);
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") goTo(target + 1);
    else if (e.key === "ArrowLeft") goTo(target - 1);
    else return;
    e.preventDefault();
  };
  const single = count < 2;

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Projects">
      <motion.div
        tabIndex={single ? undefined : 0}
        role="group"
        aria-label="Project cards, use the left and right arrow keys"
        onKeyDown={single ? undefined : onKeyDown}
        onPan={single ? undefined : (_, info) => turn.set(turn.get() - info.delta.x / DRAG_PER_CARD)}
        onPanEnd={single ? undefined : (_, info) => goTo(Math.round(turn.get() - (info.velocity.x * 0.12) / DRAG_PER_CARD))}
        className="ring-stage"
      >
        <ul className="ring-cards">
          {projects.map((project, i) => (
            <RingCard
              key={project.title}
              project={project}
              index={i}
              count={count}
              turn={turn}
              front={i === current}
              onPick={() => pick(i)}
            />
          ))}
        </ul>
      </motion.div>

      {!single && (
        <div className="mt-8 flex items-center justify-center gap-5">
          <button type="button" onClick={() => goTo(target - 1)} aria-label="Previous project" className="btn-icon">
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <p aria-live="polite" className="min-w-16 text-center font-mono text-sm text-muted">
            <span className="sr-only">{projects[current].title}, </span>
            {current + 1} / {count}
          </p>
          <button type="button" onClick={() => goTo(target + 1)} aria-label="Next project" className="btn-icon">
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
