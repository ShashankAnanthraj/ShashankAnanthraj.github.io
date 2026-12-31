import { Award } from "lucide-react";

import GlassCard from "../components/GlassCard";
import Section from "../components/Section";
import { CERTIFICATIONS, EDUCATION } from "../data";

function certBorder(cert) {
  if (cert.inProgress) return "!border-dashed !border-white/40";
  return cert.highlight ? "!border-glint/60" : "";
}

export default function Certifications() {
  return (
    <Section id="certifications" kicker="Credentials" title={["Certifications", "& Education"]}>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <GlassCard as="li" key={cert.title} className={`flex items-center gap-4 p-5 ${certBorder(cert)}`}>
            {cert.img ? (
              <img src={cert.img} alt="" width="64" height="64" loading="lazy" decoding="async" className="h-16 w-16 flex-shrink-0 object-contain" />
            ) : (
              <span aria-hidden="true" className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5">
                <Award size={26} className="text-glint" />
              </span>
            )}
            <div className="min-w-0">
              <h3 className="font-semibold leading-snug text-white">{cert.title}</h3>
              <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
              {cert.inProgress && <p className="tag mt-2 w-fit border-white/50 text-white">In progress</p>}
            </div>
          </GlassCard>
        ))}
      </ul>

      <GlassCard className="mt-6 flex flex-col items-start gap-5 p-7 sm:flex-row sm:items-center">
        <img src={EDUCATION.logo} alt="" width="80" height="80" loading="lazy" decoding="async" className="h-20 w-20 flex-shrink-0 rounded-2xl bg-white object-contain p-1.5" />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-glint">Education</p>
          <h3 className="mt-2 text-xl font-bold text-white">{EDUCATION.degree}</h3>
          <p className="text-muted">{EDUCATION.college}</p>
        </div>
      </GlassCard>
    </Section>
  );
}
