import { useState } from "react";

import FilterPills from "../components/FilterPills";
import ProjectCard from "../components/ProjectCard";
import ProjectRing from "../components/ProjectRing";
import Section from "../components/Section";
import { useMediaQuery } from "../lib/hooks";
import { PROJECT_TAGS, PROJECTS } from "../data";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const wide = useMediaQuery("(min-width: 768px)");
  const visible = PROJECTS.filter((p) => filter === "All" || p.tags.includes(filter));

  return (
    <Section
      id="projects"
      kicker="Selected work"
      title={["Things I've", "Built"]}
      subtitle="Migration tooling, LLM-assisted converters and lakehouse applications."
      width="max-w-7xl"
    >
      <FilterPills label="Filter projects" options={PROJECT_TAGS} value={filter} onChange={setFilter} />
      {wide ? (
        <ProjectRing key={filter} projects={visible} />
      ) : (
        <ul key={filter} tabIndex={0} aria-label="Projects, swipe sideways for more" className="swipe-row">
          {visible.map((project) => (
            <li key={project.title}><ProjectCard project={project} /></li>
          ))}
        </ul>
      )}
    </Section>
  );
}
