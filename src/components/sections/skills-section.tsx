import { skillGroups } from "@/lib/data";

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="bg-porcelain px-5 py-18 text-ink md:px-6 md:py-22 lg:pb-34 lg:pt-30">
      <div className="mx-auto grid max-w-[77rem] gap-y-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12">
        <h2 id="skills-heading" className="text-4xl font-semibold leading-10 tracking-[-0.025em] lg:text-[3.25rem] lg:leading-14">Skills</h2>
        <dl className="divide-y divide-ink/12 lg:pt-3">
          {skillGroups.map((group) => (
            <div key={group.label} className="grid gap-x-6 gap-y-1 py-5.5 first:pt-0 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)]">
              <dt className="text-[1.0625rem] leading-7 text-muted-foreground">{group.label}</dt>
              <dd className="text-pretty text-xl font-medium leading-7">{group.tools.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
