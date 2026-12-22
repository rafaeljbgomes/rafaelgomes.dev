"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";

import type { Project, ProjectProof } from "@/lib/types";

const ProjectDetailDialog = dynamic(() => import("@/components/projects/project-detail-dialog").then((module) => module.ProjectDetailDialog), { ssr: false });

type OpenProject = (projectId: string, trigger: HTMLButtonElement) => void;

const splitClassName = "grid gap-y-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12";
const linkClassName = "underline decoration-porcelain/40 decoration-1 underline-offset-[5px] transition-colors duration-150 hover:decoration-porcelain";
const focusClassName = "rounded-[2px] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-porcelain";

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const dialogTriggerRef = useRef<HTMLButtonElement | null>(null);
  const activeProject = projects.find((project) => project.id === activeProjectId);
  const featuredProjects = projects.filter((project) => project.featured);
  const earlierProjects = projects.filter((project) => !project.featured);

  const openProject: OpenProject = (projectId, trigger) => {
    dialogTriggerRef.current = trigger;
    setActiveProjectId(projectId);
  };

  const closeProject = () => {
    setActiveProjectId(null);
    window.requestAnimationFrame(() => dialogTriggerRef.current?.focus());
  };

  return (
    <>
      <div className="flex flex-col gap-24 lg:gap-38">
        {featuredProjects.map((project) => <FeaturedProject key={project.id} project={project} onOpen={openProject} />)}

        <div className={splitClassName}>
          <h3 className="text-[1.75rem] font-semibold leading-9 tracking-[-0.015em]">Earlier projects</h3>
          <ul className="divide-y divide-porcelain/15">
            {earlierProjects.map((project) => (
              <li key={project.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-8 py-5 first:pt-0 last:pb-0">
                <div>
                  <button type="button" aria-haspopup="dialog" onClick={(event) => openProject(project.id, event.currentTarget)} className={`min-h-11 text-left text-xl font-medium leading-7 lg:min-h-9 ${linkClassName} ${focusClassName}`}>
                    {project.card.title}
                  </button>
                  <p className="mt-1 max-w-[58ch] text-[1.0625rem] leading-[1.6875rem] text-muted-graphite">{project.card.lead} {project.card.stack}</p>
                </div>
                <span className="pt-2 text-[1.0625rem] leading-7 tabular-nums text-muted-graphite lg:pt-1">{project.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {activeProject && <ProjectDetailDialog project={activeProject} projectIndex={projects.indexOf(activeProject)} projectCount={projects.length} open onOpenChange={(open) => { if (!open) closeProject(); }} />}
    </>
  );
}

function FeaturedProject({ project, onOpen }: { project: Project; onOpen: OpenProject }) {
  const { card } = project;

  return (
    <article>
      {card.image && (
        <Image src={card.image.src} alt={card.image.alt} width={card.image.width} height={card.image.height} sizes="(max-width: 1280px) 100vw, 1232px" className="mb-7 h-auto w-full rounded-[0.5rem] lg:mb-10" />
      )}

      <div className={splitClassName}>
        <div>
          <h3 className="text-balance text-4xl font-semibold leading-10 tracking-[-0.025em] lg:text-[3.25rem] lg:leading-14">{card.title}</h3>
          <p className="mt-2 text-[1.0625rem] leading-[1.6875rem] text-muted-graphite">{card.context}</p>
        </div>
        <div>
          <p className="max-w-[56ch] text-pretty text-[1.1875rem] leading-[1.8125rem] lg:text-[1.375rem] lg:leading-[2.0625rem]">{card.lead}</p>
          <p className="mt-4 max-w-[60ch] text-[1.0625rem] leading-[1.6875rem] text-muted-graphite">{card.stack}</p>
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-1 text-[1.0625rem] font-medium">
            <button type="button" aria-haspopup="dialog" aria-label={`How I built it: ${card.title}`} onClick={(event) => onOpen(project.id, event.currentTarget)} className={`min-h-11 ${linkClassName} ${focusClassName}`}>How I built it</button>
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`Code on GitHub: ${card.title}`} className={`inline-flex min-h-11 items-center ${linkClassName} ${focusClassName}`}>Code on GitHub</a>}
          </div>
        </div>
      </div>

      {card.proof && (
        <div className="mt-9 grid border-t border-porcelain/15 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12">
          {card.proof.map((item) => <ProofItem key={item.label} item={item} />)}
        </div>
      )}
    </article>
  );
}

function ProofItem({ item }: { item: ProjectProof }) {
  return (
    <div className="border-porcelain/15 py-6 not-first:border-t lg:pb-0 lg:not-first:border-t-0">
      <h4 className="text-[1.0625rem] font-medium leading-[1.6875rem]">{item.label}</h4>
      <p className="mt-4 font-technical text-sm leading-5 text-muted-graphite">{item.call}(<wbr />&quot;{item.key}&quot;)</p>
      <p className="mt-1 font-technical text-2xl leading-8 tracking-[-0.02em] wrap-anywhere lg:text-3xl lg:leading-10">{item.value}</p>
      <p className="mt-3 text-[1.0625rem] leading-[1.6875rem] text-muted-graphite">{item.explanation}</p>
    </div>
  );
}
