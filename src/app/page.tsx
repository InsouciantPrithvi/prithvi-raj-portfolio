import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { CraftLab } from "@/components/CraftLab";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <CraftLab />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
