import { useRef } from "react";
import { useInView } from "framer-motion";

const STAGES = ["ingest", "clean", "serve"];

/**
 * Page section with a two-tone heading. The first time it appears it assembles
 * like a pipeline: tagged frames flash up, then the content fades in (800ms, CSS).
 */
export default function Section({ id, kicker, title, subtitle, width = "max-w-6xl", children }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  const [first, second] = title;

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-title`}
      data-assembled={seen}
      className={`assemble relative mx-auto px-4 py-20 sm:px-8 md:py-28 ${width}`}
    >
      <div aria-hidden="true" className="assemble-frames">
        {STAGES.map((stage) => (
          <span key={stage}><b>{stage}</b></span>
        ))}
      </div>

      <div className="assemble-content">
        <div className="mb-10 md:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-glint">{kicker}</p>
          <h2
            id={`${id}-title`}
            className="mt-3 font-display text-[clamp(2.75rem,9vw,7rem)] uppercase leading-[1.02]"
          >
            <span className="block text-white">{first}</span>{" "}
            <span className="accent-text block w-fit max-w-full">{second}</span>
          </h2>
          {subtitle && <p className="mt-5 max-w-2xl text-muted">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
