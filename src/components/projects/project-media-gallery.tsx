"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { FullscreenMediaDialog } from "@/components/projects/fullscreen-media-dialog";
import { ProjectMediaDisplay } from "@/components/projects/project-media";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

export function ProjectMediaGallery({ project }: { project: Project }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const fullscreenButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const media = project.media[activeIndex];
  const hasMultiple = project.media.length > 1;

  if (!media) return null;
  const goTo = (direction: -1 | 1) => setActiveIndex((index) => (index + direction + project.media.length) % project.media.length);

  return (
    <>
      <div className="graphite-card flex flex-col gap-4 self-start rounded-[2rem] p-3">
        <div className="relative aspect-video w-full overflow-hidden rounded-[1.55rem] bg-black">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={`${project.id}-${activeIndex}`} initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 44 }} animate={{ opacity: 1, x: 0 }} exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -44 }} transition={{ duration: 0.36, ease }} className="absolute inset-0">
              <ProjectMediaDisplay media={media} projectTitle={project.title} mode="gallery" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-3 px-2 pb-2">
          {hasMultiple && <button type="button" onClick={() => goTo(-1)} className="glass-control grid size-11 shrink-0 place-items-center rounded-full text-porcelain transition-colors hover:bg-porcelain/14" aria-label="Previous project media"><ArrowLeft className="size-5" /></button>}
          {hasMultiple && <button type="button" onClick={() => goTo(1)} className="glass-control grid size-11 shrink-0 place-items-center rounded-full text-porcelain transition-colors hover:bg-porcelain/14" aria-label="Next project media"><ArrowRight className="size-5" /></button>}
          <span className="shrink-0 font-technical text-xs text-porcelain/86">{String(activeIndex + 1).padStart(2, "0")} / {String(project.media.length).padStart(2, "0")}</span>
          <div className="hidden min-w-0 flex-1 gap-2 sm:flex" role="group" aria-label="Select project media">
            {hasMultiple && project.media.map((item, index) => <button key={`${item.src}-${index}`} type="button" onClick={() => setActiveIndex(index)} className="group flex h-6 flex-1 items-center" aria-label={`Show media ${index + 1}`} aria-pressed={index === activeIndex}><span className={cn("h-1.5 w-full rounded-full transition-colors", index === activeIndex ? "bg-glacier" : "bg-porcelain/22 group-hover:bg-porcelain/46")} /></button>)}
          </div>
          <button ref={fullscreenButtonRef} type="button" onClick={() => setFullscreenOpen(true)} className="glass-control ml-auto grid size-11 shrink-0 place-items-center rounded-full text-porcelain transition-colors hover:bg-porcelain/14" aria-label="Open current media fullscreen"><Maximize2 className="size-5" /></button>
        </div>
      </div>
      <FullscreenMediaDialog media={media} projectTitle={project.title} open={fullscreenOpen} onOpenChange={setFullscreenOpen} returnFocusRef={fullscreenButtonRef} />
    </>
  );
}
