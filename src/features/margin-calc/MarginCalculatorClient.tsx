"use client";

import { useState } from "react";
import { FadeInUp } from "@/components/motion/FadeInUp";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import { calculateMargin } from "@/lib/api/margin";
import { getLotSize } from "@/lib/compliance/sebi";
import type { MarginInput } from "@/types/margin";
import { Breakdown } from "./Breakdown";
import { CalcForm } from "./CalcForm";
import { Tips } from "./Tips";

export function MarginCalculatorClient() {
  const [input, setInput] = useState<MarginInput>({
    instrumentType: "futures",
    symbol: "NIFTY",
    lotSize: getLotSize("NIFTY"),
    lots: 1,
    pricePerShare: 22500,
    action: "buy",
  });

  const breakdown = calculateMargin(input);

  const handleChange = (newInput: MarginInput) => {
    setInput(newInput);
  };

  return (
    <StaggerChildren className="space-y-6">
      <FadeInUp>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text-default">Margin Calculator</h1>
            <p className="text-sm text-text-muted">
              Calculate SPAN & exposure margin for F&O trades
            </p>
          </div>
        </div>
      </FadeInUp>

      <div className="grid gap-6 lg:grid-cols-2">
        <FadeInUp>
          <CalcForm onChange={handleChange} />
        </FadeInUp>

        <FadeInUp>
          <div className="lg:sticky lg:top-20">
            <Breakdown breakdown={breakdown} />
          </div>
        </FadeInUp>
      </div>

      <FadeInUp>
        <Tips />
      </FadeInUp>
    </StaggerChildren>
  );
}
