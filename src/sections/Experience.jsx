import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

import GlassCard from "../components/GlassCard";
import JobDetails from "../components/JobDetails";
import LogoBadge from "../components/LogoBadge";
import Section from "../components/Section";
import { useMediaQuery } from "../lib/hooks";
import { tabProps } from "../lib/tabs";
import { EXPERIENCES } from "../data";

// data.js lists the newest job first; the journey runs oldest to newest.
const JOBS = [...EXPERIENCES].reverse();

const W = 1000;
const H = 200;
const POINTS = JOBS.map((_, i) => ({
  x: (W / JOBS.length) * (i + 0.5),
  y: i % 2 ? 55 : 145,
  above: i % 2 === 1, // labels sit on the outside of the curve
}));
const LAST = POINTS[POINTS.length - 1];

// Smooth wave through every point, entering from the left edge.
const PATH = POINTS.reduce((d, p, i) => {
  const from = POINTS[i - 1] ?? { x: 0, y: 100 };
  const mid = (from.x + p.x) / 2;
  return `${d} C ${mid} ${from.y}, ${mid} ${p.y}, ${p.x} ${p.y}`;
}, "M 0 100");

/** How far the line has been drawn, 0 to 1; always complete with reduced motion. */
function useDrawn(ref, offset) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return useTransform(scrollYProgress, (v) => (reduced ? 1 : v));
}

function CurrentTag() {
  return <span className="tag border-glint/40 text-glint">Current</span>;
}

function CurvedTimeline() {
  const ref = useRef(null);
  const drawn = useDrawn(ref, ["start 0.9", "end 0.8"]);
  const [selected, setSelected] = useState(JOBS.length - 1);
  const job = JOBS[selected];
  const tabs = tabProps({ idBase: "job", count: JOBS.length, selected, onSelect: setSelected });

  return (
    <>
      <div ref={ref} className="relative mt-20">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="block w-full overflow-visible">
          <defs>
            <linearGradient id="journey" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={LAST.x} y2="0">
              <stop offset="0" stopColor="#2D6EFF" />
              <stop offset="1" stopColor="#5EDCF7" />
            </linearGradient>
          </defs>
          <path d={PATH} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="2" />
          <motion.path d={PATH} fill="none" stroke="url(#journey)" strokeWidth="12" strokeOpacity="0.2" style={{ pathLength: drawn }} />
          <motion.path d={PATH} fill="none" stroke="url(#journey)" strokeWidth="3" style={{ pathLength: drawn }} />
        </svg>

        <div role="tablist" aria-label="Jobs, oldest to newest" className="absolute inset-0">
          {JOBS.map((j, i) => (
            <button
              key={j.company}
              {...tabs.tab(i)}
              className={`journey-point ${POINTS[i].above ? "journey-point-above" : ""}`}
              style={{ left: `${(POINTS[i].x / W) * 100}%`, top: `${(POINTS[i].y / H) * 100}%`, width: `${100 / JOBS.length - 1}%` }}
            >
              <span aria-hidden="true" className="journey-dot" />
              <span className="block py-3">
                <span className="block text-sm font-semibold leading-tight text-white">{j.company}</span>
                <span className="mt-1 block font-mono text-[11px] leading-tight text-muted">{j.period}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <GlassCard className="mt-20 p-8" {...tabs.panel}>
        <motion.div key={job.company} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <div className="mb-6 flex items-center gap-5">
            <LogoBadge src={job.logo} name={job.company} size={job.logoWide ? "w-28 h-16" : "w-16 h-16"} />
            <div className="min-w-0">
              <h3 className="flex flex-wrap items-center gap-3 text-xl font-bold text-white">
                {job.company} {job.current && <CurrentTag />}
              </h3>
              <p className="font-semibold text-glint">{job.role}</p>
              <p className="font-mono text-xs text-muted">{job.period}</p>
            </div>
          </div>
          <JobDetails job={job} idBase="client" />
        </motion.div>
      </GlassCard>
    </>
  );
}

function VerticalTimeline() {
  const ref = useRef(null);
  const drawn = useDrawn(ref, ["start 0.8", "end 0.8"]);
  const [open, setOpen] = useState(JOBS.length - 1);

  return (
    <div ref={ref} className="relative pl-7">
      <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-3 w-0.5 bg-white/10" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: drawn }}
        className="absolute bottom-0 left-[5px] top-3 w-0.5 origin-top bg-gradient-to-b from-electric to-glint"
      />
      <ol className="space-y-4">
        {JOBS.map((job, i) => (
          <li key={job.company} className="relative">
            <span aria-hidden="true" className={`absolute -left-7 top-8 h-3 w-3 rounded-full ${job.current ? "bg-glint shadow-[0_0_14px_#5EDCF7]" : "bg-electric"}`} />
            <GlassCard>
              <h3>
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`job-body-${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-3 rounded-3xl p-5 text-left"
                >
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 text-lg font-bold text-white">
                      {job.company} {job.current && <CurrentTag />}
                    </span>
                    <span className="mt-1 block font-semibold text-glint">{job.role}</span>
                    <span className="mt-1 block font-mono text-xs font-normal text-muted">{job.period}</span>
                  </span>
                  <ChevronDown size={20} aria-hidden="true" className={`flex-shrink-0 text-muted transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
              </h3>
              <div id={`job-body-${i}`} hidden={open !== i} className="border-t border-white/10 p-5">
                <LogoBadge src={job.logo} name={job.company} size={job.logoWide ? "mb-5 w-28 h-16" : "mb-5 w-16 h-16"} />
                <JobDetails job={job} idBase={`client-${i}`} />
              </div>
            </GlassCard>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  const wide = useMediaQuery("(min-width: 768px)");
  return (
    <Section
      id="experience"
      kicker="Career"
      title={["My", "Journey"]}
      subtitle="Tap any role to expand the detail — multi-client engagements have their own tabs."
    >
      {wide ? <CurvedTimeline /> : <VerticalTimeline />}
    </Section>
  );
}
