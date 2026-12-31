import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";

import GlassCard from "../components/GlassCard";
import Section from "../components/Section";
import { useMediaQuery } from "../lib/hooks";
import { tabProps } from "../lib/tabs";
import { MEDALLION } from "../data";

const DURATION = 9; // seconds; matches the flow-* animations in index.css
const METALS = ["bronze", "silver", "gold"];
// Class names are written in full so Tailwind keeps them.
const METAL_DOT = { bronze: "flow-bronze", silver: "flow-silver", gold: "flow-gold" };
const METAL_TEXT = { Bronze: "text-metal-bronze", Silver: "text-metal-silver", Gold: "text-metal-gold" };

/**
 * Particles run the length of the track. They start scattered and bronze, settle
 * into line as they turn silver, and arrive evenly spaced and gold.
 */
function DataFlow({ count }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} aria-hidden="true" data-running={inView} className="flow">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          data-rest={METALS[Math.floor((i / count) * 3)]}
          className="flow-particle"
          style={{
            "--scatter": `${((i * 37) % 11) * 4 - 20}px`,
            "--rest": `${((i + 0.5) / count) * 100}%`,
            animationDelay: `${(-DURATION * i) / count}s`,
          }}
        >
          {METALS.map((metal) => (
            <i key={metal} className={METAL_DOT[metal]} style={{ animationDelay: `${(-DURATION * i) / count}s` }} />
          ))}
        </span>
      ))}
    </div>
  );
}

export default function Architecture() {
  const [selected, setSelected] = useState(0);
  const wide = useMediaQuery("(min-width: 768px)");
  const layer = MEDALLION[selected];
  const tabs = tabProps({ idBase: "layer", count: MEDALLION.length, selected, onSelect: setSelected });

  return (
    <Section
      id="architecture"
      kicker="How I build"
      title={["Medallion", "Architecture"]}
      subtitle="Select a layer to see how data moves from raw ingestion to business-ready marts."
    >
      <DataFlow count={wide ? 24 : 9} />
      <div role="tablist" aria-label="Pipeline layers" className="grid grid-cols-3 gap-2 sm:gap-5">
        {MEDALLION.map((l, i) => (
          <button key={l.name} {...tabs.tab(i)} className={`layer-tab ${METAL_TEXT[l.name]}`}>
            <span className="block font-display text-2xl uppercase sm:text-4xl">{l.name}</span>
            <span className="mt-1 block text-xs text-muted sm:text-sm">{l.tagline}</span>
          </button>
        ))}
      </div>

      <GlassCard className="mt-5 p-6 sm:p-8" {...tabs.panel}>
        <motion.div key={layer.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <h3 className={`font-display text-3xl uppercase ${METAL_TEXT[layer.name]}`}>{layer.name} Layer</h3>
          <p className="mt-3 max-w-3xl text-lg text-white">{layer.desc}</p>
          <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
            {layer.points.map((point) => (
              <li key={point} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-sm text-white">
                <Check size={16} aria-hidden="true" className={`flex-shrink-0 ${METAL_TEXT[layer.name]}`} />
                {point}
              </li>
            ))}
          </ul>
        </motion.div>
      </GlassCard>
    </Section>
  );
}
