import { SectionHeader } from "@/components/shared/server/SectionHeader";
import { ProjectRowCard } from "@/features/projects/components/server/ProjectRowCard";
import { getFeaturedProjects } from "@/features/projects/services/projects.service";

export async function ProjectsSection() {
  const projects = await getFeaturedProjects();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-defer mx-auto w-full max-w-6xl px-4 py-12 md:px-8 md:py-20"
    >
      <SectionHeader
        index="01"
        label="WORK"
        title="Selected Production Work"
        titleId="projects-heading"
        className="pb-8"
      />
      <div className="flex flex-col">
        {projects.map((project) => (
          <ProjectRowCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
