import { Marquee } from "@/components/ui/marquee";

const TRUST_ITEMS = [
  "NSE Listed Stocks",
  "BankNifty Options",
  "Real-time Data",
  "SEBI Compliant",
  "SPAN Margin",
  "PCR Analysis",
  "Max Pain",
  "OI Heatmap",
  "Smart Money Concepts",
  "ICT Framework",
];

export function TrustStrip() {
  return (
    <section className="border-y border-border-default bg-surface-1 py-4">
      <Marquee duration={40} pauseOnHover>
        {TRUST_ITEMS.map((item) => (
          <span key={item} className="text-micro whitespace-nowrap px-4">
            {item}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
