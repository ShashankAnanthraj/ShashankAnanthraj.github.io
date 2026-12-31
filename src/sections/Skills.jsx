import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import FilterPills from "../components/FilterPills";
import GlassCard from "../components/GlassCard";
import Section from "../components/Section";
import { SKILL_GROUPS, SKILL_TABS } from "../data";

export default function Skills() {
  const [tab, setTab] = useState("All");
  const visible = SKILL_GROUPS.filter((g) => tab === "All" || g.tab === tab);

  return (
    <Section
      id="skills"
      kicker="Toolbox"
      title={["The", "Toolkit"]}
      subtitle="Filter by area to see what I work with day to day."
    >
      <FilterPills label="Filter skills" options={SKILL_TABS} value={tab} onChange={setTab} />
      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((group) => (
            <motion.li
              key={group.category}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
            >
              <GlassCard className="h-full p-6">
                <group.icon size={26} aria-hidden="true" className="text-glint" />
                <h3 className="mt-4 text-lg font-bold text-white">{group.category}</h3>
                <p className="mt-1 text-sm text-muted">{group.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="tag">{skill}</li>
                  ))}
                </ul>
              </GlassCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Section>
  );
}
