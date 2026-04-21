"use client";

import { Minus, Plus } from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getLotSize } from "@/lib/compliance/sebi";
import type { ActionType, InstrumentType, MarginInput, OptionType } from "@/types/margin";
import { FNO_SYMBOLS } from "@/types/margin";

interface CalcFormProps {
  onChange: (input: MarginInput) => void;
}

const EXPIRIES = ["2026-04-30", "2026-05-07", "2026-05-14", "2026-05-28"];

export function CalcForm({ onChange }: CalcFormProps) {
  const [instrumentType, setInstrumentType] = useState<InstrumentType>("futures");
  const [symbol, setSymbol] = useState("NIFTY");
  const [lots, setLots] = useState(1);
  const [price, setPrice] = useState(22500);
  const [action, setAction] = useState<ActionType>("buy");
  const [strike, setStrike] = useState(22500);
  const [expiry, setExpiry] = useState(EXPIRIES[0] ?? "");
  const [optionType, setOptionType] = useState<OptionType>("CE");
  const [symbolSearch, setSymbolSearch] = useState("");

  const lotSize = getLotSize(symbol);

  const emitChange = useCallback(
    (overrides: Partial<MarginInput> = {}) => {
      const input: MarginInput = {
        instrumentType,
        symbol,
        lotSize,
        lots,
        pricePerShare: price,
        action,
        ...(instrumentType === "options" ? { strike, expiry, optionType } : {}),
        ...overrides,
      };
      onChange(input);
    },
    [instrumentType, symbol, lotSize, lots, price, action, strike, expiry, optionType, onChange],
  );

  const filteredSymbols = symbolSearch
    ? FNO_SYMBOLS.filter((s) => s.toLowerCase().includes(symbolSearch.toLowerCase()))
    : FNO_SYMBOLS;

  return (
    <Card className="border-border-default bg-surface-1">
      <CardHeader>
        <CardTitle className="text-base text-text-default">Calculator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Instrument Toggle */}
        <div className="space-y-2">
          <span className="text-sm font-medium text-text-muted">Instrument Type</span>
          <div className="relative flex rounded-lg bg-surface-2 p-1">
            <button
              type="button"
              className={`relative z-10 flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${instrumentType === "futures" ? "bg-accent text-surface-1" : "text-text-muted hover:text-text-default"}`}
              onClick={() => {
                setInstrumentType("futures");
                emitChange({ instrumentType: "futures" });
              }}
            >
              Futures
            </button>
            <button
              type="button"
              className={`relative z-10 flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${instrumentType === "options" ? "bg-accent text-surface-1" : "text-text-muted hover:text-text-default"}`}
              onClick={() => {
                setInstrumentType("options");
                emitChange({ instrumentType: "options" });
              }}
            >
              Options
            </button>
          </div>
        </div>

        {/* Symbol */}
        <div className="space-y-2">
          <Label htmlFor="margin-symbol" className="text-sm font-medium text-text-muted">
            Symbol
          </Label>
          <Input
            id="margin-symbol"
            value={symbolSearch || symbol}
            onChange={(e) => setSymbolSearch(e.target.value)}
            onFocus={() => setSymbolSearch("")}
            placeholder="Search symbol..."
          />
          {symbolSearch && (
            <div className="max-h-40 overflow-y-auto rounded-lg border border-border-default bg-surface-2">
              {filteredSymbols.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="flex w-full items-center justify-between px-3 py-2 text-sm text-text-default hover:bg-surface-3"
                  onClick={() => {
                    setSymbol(s);
                    setSymbolSearch("");
                    emitChange({ symbol: s, lotSize: getLotSize(s) });
                  }}
                >
                  <span>{s}</span>
                  <span className="text-xs text-text-subtle">Lot: {getLotSize(s)}</span>
                </button>
              ))}
            </div>
          )}
          <p className="text-xs text-text-subtle">
            Lot size: <span className="font-medium text-accent">{lotSize}</span>
          </p>
        </div>

        {/* Options-specific */}
        {instrumentType === "options" && (
          <div className="space-y-4 rounded-lg border border-border-default bg-surface-2/50 p-3">
            <div className="space-y-2">
              <span className="text-sm font-medium text-text-muted">Option Type</span>
              <div className="flex gap-2">
                {(["CE", "PE"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${optionType === type ? "bg-accent text-surface-1" : "bg-surface-3 text-text-muted hover:text-text-default"}`}
                    onClick={() => {
                      setOptionType(type);
                      emitChange({ optionType: type });
                    }}
                  >
                    {type === "CE" ? "Call (CE)" : "Put (PE)"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="margin-strike" className="text-sm font-medium text-text-muted">
                Strike Price
              </Label>
              <Input
                id="margin-strike"
                type="number"
                value={strike}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setStrike(v);
                  emitChange({ strike: v });
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="margin-expiry" className="text-sm font-medium text-text-muted">
                Expiry
              </Label>
              <select
                id="margin-expiry"
                value={expiry}
                onChange={(e) => {
                  setExpiry(e.target.value);
                  emitChange({ expiry: e.target.value });
                }}
                className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm text-text-default"
              >
                {EXPIRIES.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Lots */}
        <div className="space-y-2">
          <Label htmlFor="margin-lots" className="text-sm font-medium text-text-muted">
            Quantity (Lots)
          </Label>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                const v = Math.max(1, lots - 1);
                setLots(v);
                emitChange({ lots: v });
              }}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Input
              id="margin-lots"
              type="number"
              min={1}
              value={lots}
              className="text-center"
              onChange={(e) => {
                const v = Math.max(1, Number(e.target.value));
                setLots(v);
                emitChange({ lots: v });
              }}
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                const v = lots + 1;
                setLots(v);
                emitChange({ lots: v });
              }}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Price */}
        <div className="space-y-2">
          <Label htmlFor="margin-price" className="text-sm font-medium text-text-muted">
            {instrumentType === "options" ? "Premium (₹)" : "Price per Share (₹)"}
          </Label>
          <Input
            id="margin-price"
            type="number"
            min={0}
            step={0.05}
            value={price}
            onChange={(e) => {
              const v = Number(e.target.value);
              setPrice(v);
              emitChange({ pricePerShare: v });
            }}
          />
        </div>

        {/* Action */}
        <div className="space-y-2">
          <span className="text-sm font-medium text-text-muted">Action</span>
          <div className="flex gap-2">
            {(["buy", "sell"] as const).map((a) => (
              <button
                key={a}
                type="button"
                className={`flex-1 rounded-md px-3 py-1.5 text-sm font-semibold capitalize transition-colors ${action === a ? (a === "buy" ? "bg-bull text-white" : "bg-bear text-white") : "bg-surface-3 text-text-muted hover:text-text-default"}`}
                onClick={() => {
                  setAction(a);
                  emitChange({ action: a });
                }}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Calculate */}
        <Button className="w-full" variant="gold" onClick={() => emitChange()}>
          Calculate Margin
        </Button>
      </CardContent>
    </Card>
  );
}
