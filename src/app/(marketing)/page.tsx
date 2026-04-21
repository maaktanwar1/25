import { FeaturesSection } from "@/components/marketing/FeaturesSection";
import { FinalCTA } from "@/components/marketing/FinalCTA";
import { HeroSection } from "@/components/marketing/HeroSection";
import { PricingSection } from "@/components/marketing/PricingSection";
import { TrustStrip } from "@/components/marketing/TrustStrip";

export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <TrustStrip />
      <FeaturesSection />
      <PricingSection />
      <FinalCTA />
    </main>
  );
}
