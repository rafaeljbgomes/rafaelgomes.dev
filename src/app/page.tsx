import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />

      <footer className="-mt-px bg-graphite-deep px-5 pb-8 text-muted-graphite md:px-6 md:pb-10">
        <p className="mx-auto max-w-[77rem]">© 2026 Rafael Gomes</p>
      </footer>
    </main>
  );
}
