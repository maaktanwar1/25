import type { Metadata } from "next";
import { FinalCTA } from "@/components/marketing/FinalCTA";
import { PricingSection } from "@/components/marketing/PricingSection";

export const metadata: Metadata = {
  title: "Pricing — Money Saarthi",
  description:
    "Simple, transparent pricing for Indian F&O traders. Free forever plan, Pro and Premium tiers with GST included.",
};

export default function PricingPage() {
  return (
    <main>
      <PricingSection />
      <FinalCTA />
    </main>
  );
}
