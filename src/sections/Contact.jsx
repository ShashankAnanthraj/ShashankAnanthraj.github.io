import { useState } from "react";
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import BusinessCardButton from "../components/BusinessCardButton";
import GlassCard from "../components/GlassCard";
import Section from "../components/Section";
import { CONTACT } from "../data";

const LINKS = [
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", value: "Connect with me", href: CONTACT.linkedin, external: true },
  { icon: Github, label: "GitHub", value: "See my code", href: CONTACT.github, external: true },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <Section
      id="contact"
      kicker="Say hello"
      title={["Let's build", "Something"]}
      subtitle="Open to conversations about data platform, migration and AI engineering work."
    >
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {LINKS.map((link) => (
          <GlassCard as="li" key={link.label}>
            <a
              href={link.href}
              {...(link.external && { target: "_blank", rel: "noreferrer" })}
              className="flex items-center gap-4 rounded-3xl p-5"
            >
              <link.icon size={24} aria-hidden="true" className="flex-shrink-0 text-glint" />
              <span className="min-w-0">
                <span className="block font-mono text-xs text-muted">{link.label}</span>
                <span className="block break-words text-sm font-semibold text-white sm:text-base lg:text-lg">{link.value}</span>
              </span>
              {link.external && <ExternalLink size={16} aria-hidden="true" className="ml-auto flex-shrink-0 text-muted" />}
            </a>
          </GlassCard>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button type="button" onClick={copyEmail} className="btn-ghost">
          {copied ? <Check size={16} aria-hidden="true" className="text-glint" /> : <Copy size={16} aria-hidden="true" />}
          <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
        </button>
        <BusinessCardButton className="btn-primary flex h-11 px-5">Download Business Card</BusinessCardButton>
        <p className="flex items-center gap-2 text-sm text-muted sm:ml-2">
          <MapPin size={16} aria-hidden="true" /> {CONTACT.location}
        </p>
      </div>
    </Section>
  );
}
