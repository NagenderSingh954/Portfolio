import { ProgressiveBlur } from "../components/common/ProgressiveBlur";
import { BentoGridSection } from "../components/home/BentoGridSection";
import { CreativeSpaceSection } from "../components/home/CreativeSpaceSection";
import { FeaturedWorkSection } from "../components/home/FeaturedWorkSection";
import { HeroSection } from "../components/home/HeroSection";
import { MoreAboutMeSection } from "../components/home/MoreAboutMeSection";
// import { ResponsiveShowcaseSection } from "../components/home/ResponsiveShowcaseSection";
import { SkillsToolsSection } from "../components/home/SkillsToolsSection";
import { Footer } from "../components/layout/Footer";

export function HomePage() {
  return (
    <main className="relative bg-[#0A0A0A] dark:bg-white w-full">
      <ProgressiveBlur position="top" />
      <HeroSection />
      <BentoGridSection />
      <div className="relative w-full bg-[#0A0A0A] dark:bg-white overflow-hidden flex items-center justify-center">
        <MoreAboutMeSection />
      </div>
      <SkillsToolsSection />
      {/* <ResponsiveShowcaseSection /> */}
      <FeaturedWorkSection headingLevel="h2" />
      <CreativeSpaceSection />
      <Footer />
    </main>
  );
}
