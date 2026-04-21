"use client";

import { ExternalLink, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const BROKERS = [
  {
    name: "Zerodha",
    brokerage: "₹20/order or 0.03%",
    spanNote: "Uses NSE SPAN calculator with real-time updates",
    url: "https://zerodha.com/margin-calculator",
  },
  {
    name: "Upstox",
    brokerage: "₹20/order",
    spanNote: "SPAN + peak margin compliance integrated",
    url: "https://upstox.com/calculator/span-margin-calculator",
  },
  {
    name: "Angel One",
    brokerage: "₹20/order",
    spanNote: "Margin calculator with multi-leg strategy support",
    url: "https://www.angelone.in/calculators/margin-calculator",
  },
] as const;

const TIPS = [
  "Maintain 2x margin buffer for safety — avoid margin calls during volatile sessions.",
  "Margins change intraday — always verify with your broker before placing orders.",
  "SEBI revised peak margin rules: brokers collect margin at beginning of trade, not end of day.",
] as const;

export function Tips() {
  return (
    <div className="space-y-4">
      <Card className="border-border-default bg-surface-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base text-text-default">
            <Shield className="h-4 w-4 text-accent" />
            Margin Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {TIPS.map((tip) => (
              <li key={tip} className="flex gap-2 text-sm text-text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {tip}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="border-border-default bg-surface-1">
        <CardHeader>
          <CardTitle className="text-base text-text-default">Broker Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border-default">
            {BROKERS.map((broker) => (
              <div
                key={broker.name}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium text-text-default">{broker.name}</p>
                  <p className="text-xs text-text-muted">{broker.brokerage}</p>
                  <p className="text-xs text-text-subtle">{broker.spanNote}</p>
                </div>
                <a
                  href={broker.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-accent hover:underline"
                >
                  Learn more
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
