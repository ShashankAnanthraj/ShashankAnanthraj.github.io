import { useState } from "react";
import { Briefcase, Check } from "lucide-react";

import LogoBadge from "./LogoBadge";
import { tabProps } from "../lib/tabs";

/** Summary, client tabs and tags for one job. Parts without data are left out. */
export default function JobDetails({ job, idBase }) {
  const [selected, setSelected] = useState(0);
  const client = job.clients[selected];
  const hasTabs = job.clients.length > 1;
  const tabs = tabProps({ idBase, count: job.clients.length, selected, onSelect: setSelected });

  return (
    <>
      <p className="max-w-3xl text-lg leading-relaxed text-white">{job.summary}</p>

      {hasTabs && (
        <div role="tablist" aria-label={`Clients at ${job.company}`} className="mt-6 flex flex-wrap gap-2">
          {job.clients.map((c, i) => (
            <button key={c.name} {...tabs.tab(i)} className="pill">
              <LogoBadge src={c.logo} name={c.name} size="w-5 h-5 text-[9px]" rounded="rounded" />
              {c.name}
            </button>
          ))}
        </div>
      )}

      {client && (
        <div {...(hasTabs && tabs.panel)} className="mt-6 rounded-xl">
          <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-glint">
            <Briefcase size={14} aria-hidden="true" /> Client: {client.name}
          </p>
          <ul className="grid gap-x-8 gap-y-3 lg:grid-cols-2">
            {client.points.map((point) => (
              <li key={point} className="flex gap-3 text-muted">
                <Check size={16} aria-hidden="true" className="mt-1 flex-shrink-0 text-glint" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {job.tags.length > 0 && (
        <ul aria-label="Technologies" className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
          {job.tags.map((tag) => (
            <li key={tag} className="tag">{tag}</li>
          ))}
        </ul>
      )}
    </>
  );
}
