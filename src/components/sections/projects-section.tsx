import { ProjectShowcase } from "@/components/projects/project-showcase";
import { projects } from "@/lib/data";

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-graphite-deep px-5 py-20 text-porcelain md:px-6 md:pb-34 md:pt-30">
      <div className="mx-auto max-w-[77rem]">
        <h2 id="projects-heading" className="mb-8 text-[1.375rem] font-medium leading-7">Projects</h2>
        <ProjectShowcase projects={projects} />
      </div>
    </section>
  );
}
