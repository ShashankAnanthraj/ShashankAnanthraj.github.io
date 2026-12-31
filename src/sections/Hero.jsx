import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, Sparkles } from "lucide-react";

import Counter from "../components/Counter";
import GlassCard from "../components/GlassCard";
import RotatingRoles from "../components/RotatingRoles";
import profileImg from "../assets/profile.jpg";
import { CONTACT, EXPERIENCES, HIGHLIGHT_BADGE, ROLES, STATS } from "../data";

const INTRO_KEY = "intro-seen";
const EASE = [0.22, 1, 0.36, 1];

// Picked up automatically once the file is added; until then this is empty.
const cutoutImg = Object.values(
  import.meta.glob("../assets/profile-cutout.png", { eager: true, query: "?url", import: "default" })
)[0];

const currentJob = EXPERIENCES.find((job) => job.current);
const [firstName, ...otherNames] = CONTACT.name.split(" ");

function introSeen() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

/** The giant word: outline draws itself, then the fill fades in (2.1s in total). */
function GiantWord({ play }) {
  const text = {
    x: 500, y: 227, textAnchor: "middle", textLength: 984, lengthAdjust: "spacingAndGlyphs",
  };
  return (
    <svg viewBox="0 0 1000 232" aria-hidden="true" className={`giant-word ${play ? "giant-word-play" : ""}`}>
      <defs>
        <linearGradient id="word-fill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2D6EFF" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <text {...text} className="giant-word-text giant-word-halo">PORTFOLIO</text>
      <text {...text} className="giant-word-text giant-word-fill" fill="url(#word-fill)">PORTFOLIO</text>
      <text {...text} className="giant-word-text giant-word-outline">PORTFOLIO</text>
    </svg>
  );
}

function Portrait() {
  if (cutoutImg) {
    return <img src={cutoutImg} alt={`Portrait of ${CONTACT.name}`} className="portrait-cutout" />;
  }
  return (
    <div className="portrait-frame">
      <img src={profileImg} width="800" height="1000" alt={`Portrait of ${CONTACT.name}`} fetchPriority="high" />
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const [firstVisit] = useState(() => !introSeen());
  const play = firstVisit && !reduced;

  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // Storage can be blocked; the intro then simply plays again.
    }
  }, []);

  const enter = (delay, y = 24) => ({
    initial: play ? { opacity: 0, y } : false,
    animate: { opacity: 1, y: 0 },
    transition: play ? { duration: 0.7, delay, ease: EASE } : { duration: 0 },
  });

  return (
    <section id="top" aria-label="Introduction" className="hero">
      <GiantWord play={play} />

      <div className="hero-grid">
        <motion.div {...enter(0.5, 60)} className="hero-portrait">
          <Portrait />
        </motion.div>

        <motion.div {...enter(0.9)} className="hero-identity">
          {currentJob && (
            <p className="badge border-glint/30 text-glint">
              <span aria-hidden="true" className="h-2 w-2 flex-shrink-0 rounded-full bg-glint shadow-[0_0_10px_#5EDCF7]" />
              <span>{currentJob.role} @ {currentJob.company}</span>
            </p>
          )}
          <h1 className="mt-5 font-display text-5xl uppercase leading-[1.05] sm:text-6xl lg:text-5xl xl:text-6xl min-[1400px]:text-7xl">
            <span className="block text-white">{firstName}</span>
            <span className="accent-text block">{otherNames.join(" ")}</span>
          </h1>
          <RotatingRoles roles={ROLES} className="mt-3 w-full text-lg font-semibold text-white sm:text-xl lg:text-base xl:text-xl" />
          <p className="mt-2 text-sm text-muted">Databricks · Snowflake · PySpark · DBT · Airflow</p>
        </motion.div>

        <motion.div {...enter(1.1)} className="hero-side">
          <a href={HIGHLIGHT_BADGE.href} className="badge badge-link w-fit">
            <img src={HIGHLIGHT_BADGE.img} alt="" width="32" height="32" className="h-8 w-8 rounded-full" />
            <span className="text-left leading-tight">
              <span className="block font-semibold text-white">{HIGHLIGHT_BADGE.title}</span>
              <span className="block text-xs text-muted">{HIGHLIGHT_BADGE.subtitle}</span>
            </span>
          </a>
          <GlassCard as="dl" className="grid w-full grid-cols-2 gap-x-5 gap-y-5 p-5">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-xs leading-snug text-muted">{stat.label}</dt>
                <dd className="font-display text-3xl text-white xl:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} delay={play ? 1.1 : 0} />
                </dd>
              </div>
            ))}
          </GlassCard>
          <div className="flex flex-wrap items-center gap-2">
            <a href="#projects" className="btn-primary flex h-11 px-5">
              <Sparkles size={16} aria-hidden="true" /> View my work
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={16} aria-hidden="true" /> Get in touch
            </a>
            {[
              { href: CONTACT.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: CONTACT.github, icon: Github, label: "GitHub" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noreferrer"
                className="btn-icon"
              >
                <link.icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
