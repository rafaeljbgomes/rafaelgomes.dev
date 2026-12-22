import { contactInfo, personalInfo } from "@/lib/data";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Background", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const focusClassName = "outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";
const linkClassName = cn("inline-flex min-h-11 items-center rounded-[2px] underline decoration-ink/40 decoration-1 underline-offset-[5px] transition-colors duration-150 hover:decoration-ink", focusClassName);

export function HeroSection() {
  return (
    <div className="bg-porcelain px-5 text-ink md:px-6">
      <header className="mx-auto flex h-16 max-w-[77rem] items-center justify-between md:h-20">
        {/* On phones the headline right below already says the name. */}
        <span className="hidden text-[1.0625rem] font-semibold md:block">{personalInfo.name}</span>
        <nav aria-label="Primary" className="flex gap-6 md:gap-8">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={cn("inline-flex min-h-11 items-center rounded-[2px] font-medium underline-offset-[5px] hover:underline", focusClassName)}>{item.label}</a>
          ))}
        </nav>
      </header>

      <section aria-labelledby="hero-heading" className="mx-auto max-w-[77rem] pb-16 pt-10 md:pb-24 md:pt-22">
        <h1 id="hero-heading" className="text-[2.875rem] font-semibold leading-12 tracking-[-0.04em] md:text-[5.5rem] md:leading-22 lg:text-[7rem] lg:leading-28">
          {personalInfo.name} <span className="block text-muted-foreground">{personalInfo.title}</span>
        </h1>

        <div className="mt-7 md:mt-10 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12">
          <div className="lg:col-start-2">
            <p className="max-w-[54ch] text-pretty text-[1.1875rem] leading-[1.8125rem] lg:text-[1.375rem] lg:leading-[2.0625rem]">{personalInfo.description}</p>
            <p className="mt-4 max-w-[58ch] text-pretty text-[1.0625rem] leading-[1.6875rem] text-muted-foreground">{personalInfo.goal}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 text-[1.0625rem] font-medium">
              <a href="#projects" className={cn("inline-flex h-13 items-center rounded-full bg-ink px-6.5 text-porcelain transition-colors duration-150 hover:bg-graphite", focusClassName)}>See my projects</a>
              <a href={`mailto:${contactInfo.email}`} className={linkClassName}>Email me</a>
              <a href={contactInfo.github} target="_blank" rel="noreferrer" className={linkClassName}>GitHub</a>
              <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" className={linkClassName}>LinkedIn</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
