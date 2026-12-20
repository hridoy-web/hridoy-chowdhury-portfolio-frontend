import { HeroSection } from "@/features/portfolio/components/server/HeroSection";
import { SpecStrip } from "@/features/portfolio/components/server/SpecStrip";
import { ProjectsSection } from "@/features/projects/components/server/ProjectsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SpecStrip />
      <ProjectsSection />
    </>
  );
}
