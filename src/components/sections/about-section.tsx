import { background } from "@/lib/data";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="background-heading" className="border-t border-ink/12 bg-porcelain px-5 py-18 text-ink md:px-6 md:py-22 lg:pb-34 lg:pt-30">
      <div className="mx-auto grid max-w-[77rem] gap-y-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12">
        <h2 id="background-heading" className="text-4xl font-semibold leading-10 tracking-[-0.025em] lg:text-[3.25rem] lg:leading-14">Background</h2>
        <ul className="divide-y divide-ink/12 lg:pt-3">
          {background.map((item) => (
            <li key={item.title} className="grid gap-x-6 gap-y-1 py-6.5 first:pt-0 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)]">
              <p className="text-[1.0625rem] leading-7 tabular-nums text-muted-foreground">{item.period}</p>
              <div className="text-[1.0625rem] leading-[1.6875rem]">
                <h3 className="text-xl font-medium leading-7">{item.title}</h3>
                <p className="text-muted-foreground">{item.organization}</p>
                <p className="mt-2 max-w-[52ch] text-pretty">{item.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
