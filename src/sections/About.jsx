import GlassCard from "../components/GlassCard";
import Section from "../components/Section";
import { CONTACT, EDUCATION, EXPERIENCES, STATS, SUMMARY, SUMMARY_HIGHLIGHTS } from "../data";

const job = EXPERIENCES.find((j) => j.current);
const years = STATS.find((s) => s.label === "Years of experience");

const FACTS = [
  job && ["Role", job.role],
  job && ["Company", job.company],
  ["Location", CONTACT.location],
  years && ["Experience", `${years.value}${years.suffix} years`],
  ["Education", EDUCATION.degree],
].filter(Boolean);

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const parts = SUMMARY.split(new RegExp(`(${SUMMARY_HIGHLIGHTS.map(escape).join("|")})`));

export default function About() {
  return (
    <Section id="about" kicker="Profile" title={["About", "me"]}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <p className="text-xl leading-relaxed text-white md:text-2xl md:leading-relaxed">
          {parts.map((part, i) =>
            SUMMARY_HIGHLIGHTS.includes(part) ? <strong key={i} className="font-semibold text-glint">{part}</strong> : part
          )}
        </p>
        <GlassCard as="dl" className="h-fit divide-y divide-white/10 px-6 py-2">
          {FACTS.map(([label, value]) => (
            <div key={label} className="py-4">
              <dt className="font-mono text-xs text-muted">{label}</dt>
              <dd className="mt-1 font-semibold text-white">{value}</dd>
            </div>
          ))}
        </GlassCard>
      </div>
    </Section>
  );
}
