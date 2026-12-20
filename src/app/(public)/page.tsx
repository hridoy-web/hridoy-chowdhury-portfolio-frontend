import { ContactBannerSection } from "@/features/contact/components/server/ContactBannerSection";
import { DeliveryProcessStrip } from "@/features/portfolio/components/server/DeliveryProcessStrip";
import { HeroSection } from "@/features/portfolio/components/server/HeroSection";
import { ProfileJourneySection } from "@/features/portfolio/components/server/ProfileJourneySection";
import { SpecStrip } from "@/features/portfolio/components/server/SpecStrip";
import { StackSection } from "@/features/portfolio/components/server/StackSection";
import { ProjectsSection } from "@/features/projects/components/server/ProjectsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SpecStrip />
      <ProjectsSection />
      <StackSection />
      <ProfileJourneySection />
      <DeliveryProcessStrip />
      <ContactBannerSection />
    </>
  );
}
