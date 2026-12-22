import { focusClassName, linkClassName } from "@/components/projects/project-styles";
import { contactInfo } from "@/lib/data";
import { cn } from "@/lib/utils";

const externalLinkClassName = cn("inline-flex min-h-11 items-center", linkClassName, focusClassName);

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-graphite-deep px-5 pb-18 pt-18 text-porcelain md:px-6 md:pb-22 md:pt-22 lg:pb-30 lg:pt-34">
      <div className="mx-auto max-w-[77rem]">
        <h2 id="contact-heading" className="text-pretty text-4xl font-semibold leading-[2.5625rem] tracking-[-0.03em] md:text-[3.25rem] md:leading-[3.625rem] lg:text-[4.5rem] lg:leading-[4.875rem] lg:tracking-[-0.035em]">
          {contactInfo.headline} <span className="text-muted-graphite">{contactInfo.details}</span>
        </h2>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 text-[1.0625rem] font-medium lg:mt-14">
          <a href={`mailto:${contactInfo.email}`} className={cn(focusClassName, "inline-flex h-14 items-center rounded-full bg-porcelain px-7 text-lg text-ink transition-colors duration-150 hover:bg-silver")}>{contactInfo.email}</a>
          <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" className={externalLinkClassName}>LinkedIn</a>
          <a href={contactInfo.github} target="_blank" rel="noreferrer" className={externalLinkClassName}>GitHub</a>
        </div>
      </div>
    </section>
  );
}
