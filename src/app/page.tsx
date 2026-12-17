import HeroSection from "@/components/sections/HeroSection";
import WorkedWithSection from "@/components/sections/WorkedWithSection";
import AboutMeSection from "@/components/sections/AboutMeSection";
import SelectedWorkSection from "@/components/sections/SelectedWorkSection";
import ExperienceSection from "@/components/sections/ExperienceSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* <WorkedWithSection /> */}
      <AboutMeSection />
      <SelectedWorkSection />
      <ExperienceSection />
    </>
  );
}
