import { ProgressiveBlur } from "../components/common/ProgressiveBlur";
import { SubpageHeaderBg } from "../components/common/SubpageHeaderBg";
import { BentoGridSection } from "../components/home/BentoGridSection";
import { FeaturedWorkSection } from "../components/home/FeaturedWorkSection";
import { Footer } from "../components/layout/Footer";

export function WorkPage() {
  return (
    <main className="relative bg-[#0A0A0A] dark:bg-white w-full min-h-screen overflow-hidden">
      <ProgressiveBlur position="top" />
      <SubpageHeaderBg />
      <div className="relative z-10 pt-20">
        <FeaturedWorkSection headingLevel="h1" />
        <BentoGridSection />
      </div>
      <Footer />
    </main>
  );
}
