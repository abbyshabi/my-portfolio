import { About } from "@/components/about/About";
import { Hero } from "@/components/hero/hero";
import { Projects } from "@/components/projects/projects";
import { Skills } from "@/components/skills/skills";
import Experience from "@/components/experience/experience";
import { ContactSection } from "@/components/contact/contact";

export default function Page() {
  return (
    <main className="container mx-auto space-y-2">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <ContactSection />
    </main>
  );
}
