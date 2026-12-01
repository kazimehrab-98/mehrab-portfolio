import { Hero } from "@/components/sections/hero";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { SkillMatrix } from "@/components/sections/skill-matrix";
import { ActivitySection } from "@/components/github/activity-section";
import { LanguagesSection } from "@/components/github/languages-section";
import { ContactSection } from "@/components/contact/contact-section";

// ISR: regenerate at most every 6 hours so GitHub data stays fresh without hitting rate limits.
// The GitHub fetch happens at (re)generation time, never on a visitor's request path.
export const revalidate = 21600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <LanguagesSection />
      <ProjectsGrid />
      <SkillMatrix />
      <ActivitySection />
      <ContactSection />
    </>
  );
}
