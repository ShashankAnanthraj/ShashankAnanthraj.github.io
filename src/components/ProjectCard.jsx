import GlassCard from "./GlassCard";

export default function ProjectCard({ project }) {
  return (
    <GlassCard as="article" className="flex h-full flex-col !bg-[#11121d] p-6 sm:p-7">
      {project.status && <p className="tag mb-4 w-fit border-glint/40 text-glint">{project.status}</p>}
      <h3 className="text-xl font-bold leading-snug text-white">{project.title}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{project.description}</p>
      <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="tag">{tag}</li>
        ))}
      </ul>
    </GlassCard>
  );
}
