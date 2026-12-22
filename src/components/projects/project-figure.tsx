import Image from "next/image";

import { focusClassName, linkClassName } from "@/components/projects/project-styles";
import type { ProjectMedia } from "@/lib/types";
import { cn } from "@/lib/utils";

const imageSizes = "(min-width: 1024px) 1024px, 100vw";

export function ProjectFigure({ media }: { media: ProjectMedia }) {
  return (
    <figure>
      {media.kind === "video" && (
        <video src={media.src} poster={media.poster} width={media.width} height={media.height} controls playsInline preload="none" aria-label={media.alt} className="h-auto w-full rounded-[0.5rem]" />
      )}
      {media.kind === "screenshot" && (
        <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes={imageSizes} className="h-auto w-full rounded-[0.5rem]" />
      )}
      {/* Several diagrams are black lines on a transparent background, so they need a white sheet. */}
      {media.kind === "diagram" && (
        <div className="rounded-[0.5rem] bg-white p-3 lg:p-8">
          <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes={imageSizes} className="mx-auto h-auto max-h-[44rem] w-auto max-w-full" />
        </div>
      )}
      <figcaption className="mt-3 flex flex-col items-start gap-x-8 lg:flex-row lg:items-baseline lg:justify-between text-[1.0625rem] leading-[1.6875rem] text-muted-graphite">
        <span className="max-w-[60ch]">{media.caption}</span>
        {media.kind !== "video" && (
          <a href={media.src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${media.alt}`} className={cn("inline-flex min-h-11 shrink-0 items-center", linkClassName, focusClassName)}>Open full size</a>
        )}
      </figcaption>
    </figure>
  );
}
