import AboutCursorTrail from "@/components/sections/AboutCursorTrail";
import ContactBar from "@/components/sections/ContactBar";
import FeaturesFilterGrid from "@/components/sections/FeaturesFilterGrid";
import FeaturesGridSplitLarge from "@/components/sections/FeaturesGridSplitLarge";
import HeroBillboardBrandFloatingCards from "@/components/sections/HeroBillboardBrandFloatingCards";

export default function HomePage() {
  return (
    <main>
      <HeroBillboardBrandFloatingCards />
      <AboutCursorTrail />
      <FeaturesFilterGrid />
      <FeaturesGridSplitLarge />
      <ContactBar />
    </main>
  );
}
