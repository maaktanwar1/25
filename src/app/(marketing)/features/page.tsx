import type { Metadata } from "next";
import { FeaturesSection } from "@/components/marketing/FeaturesSection";
import { FinalCTA } from "@/components/marketing/FinalCTA";

export const metadata: Metadata = {
  title: "Features — Money Saarthi",
  description:
    "Real-time scanners, margin calculator, OI heatmap, AI-powered market mood, strategy recommender and more for Indian F&O traders.",
};

export default function FeaturesPage() {
  return (
    <main>
      <FeaturesSection />
      <FinalCTA />
    </main>
  );
}
