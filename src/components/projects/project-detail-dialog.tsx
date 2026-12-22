"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";

import { ProjectFigure } from "@/components/projects/project-figure";
import { focusClassName, linkClassName } from "@/components/projects/project-styles";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const rowClassName = "grid gap-y-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-12";
const bodyClassName = "max-w-[62ch] text-pretty text-[1.0625rem] leading-[1.6875rem]";

export function ProjectDetailDialog({ project, open, onOpenChange }: { project: Project; open: boolean; onOpenChange: (open: boolean) => void }) {
  const { card } = project;
  const [leadMedia, ...otherMedia] = project.media;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-black/70"
        className="block h-dvh max-w-none overflow-y-auto overscroll-contain rounded-none border-0 bg-graphite-card-soft p-0 text-porcelain sm:max-w-none lg:h-auto lg:max-h-[calc(100dvh-3rem)] lg:max-w-[70rem] lg:rounded-[0.75rem] lg:border lg:border-porcelain/15"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-porcelain/15 bg-graphite-card-soft py-3 pl-5 pr-3 md:pl-8 lg:py-4 lg:pl-12 lg:pr-8">
          <DialogTitle className="text-balance text-[1.375rem] font-semibold leading-7 tracking-[-0.015em] lg:text-[1.75rem] lg:leading-9">{card.title}</DialogTitle>
          <DialogClose className={cn("grid size-11 shrink-0 place-items-center transition-colors duration-150 hover:bg-porcelain/10", focusClassName, "rounded-full focus-visible:outline-offset-0")} aria-label="Close project details">
            <X className="size-5" />
          </DialogClose>
        </header>

        <div className="px-5 pb-16 pt-7 md:px-8 lg:px-12 lg:pb-20 lg:pt-12">
          <div className={rowClassName}>
            <div className="text-[1.0625rem] leading-[1.6875rem] text-muted-graphite">
              <p>{project.role}</p>
              <p>{card.context ?? project.year}</p>
            </div>
            <div>
              <DialogDescription className="max-w-[56ch] text-pretty text-[1.1875rem] leading-[1.8125rem] text-porcelain lg:text-[1.375rem] lg:leading-[2.0625rem]">{card.lead}</DialogDescription>
              <p className={cn(bodyClassName, "mt-4 text-muted-graphite")}>Built with {project.stack.join(", ")}.</p>
              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className={cn("mt-3 inline-flex min-h-11 items-center text-[1.0625rem] font-medium", linkClassName, focusClassName)}>Code on GitHub</a>}
            </div>
          </div>

          {leadMedia && <div className="mt-8 lg:mt-12"><ProjectFigure media={leadMedia} /></div>}

          <div className="mt-10 lg:mt-16">
            <DetailRow title="The problem"><p>{project.problem}</p></DetailRow>
            <DetailRow title="What I did"><p>{project.contribution}</p></DetailRow>
            <DetailRow title="Technical decisions">
              <ul className="space-y-4">
                {project.decisions.map((decision) => <li key={decision}>{decision}</li>)}
              </ul>
            </DetailRow>
            <DetailRow title="The result"><p>{project.outcome}</p></DetailRow>
          </div>

          {otherMedia.length > 0 && (
            <div className="mt-10 flex flex-col gap-12 lg:mt-16 lg:gap-16">
              {otherMedia.map((media) => <ProjectFigure key={media.src} media={media} />)}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function DetailRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={cn(rowClassName, "border-t border-porcelain/15 py-7 last:pb-0 lg:py-8")}>
      <h3 className="text-xl font-medium leading-7">{title}</h3>
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
