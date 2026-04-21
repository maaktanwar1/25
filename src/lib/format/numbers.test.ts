import { describe, expect, it } from "vitest";
import {
  clamp,
  formatChange,
  formatCompact,
  formatINR,
  formatNumber,
  formatPercent,
} from "./numbers";

describe("formatINR", () => {
  it("formats as Indian rupee", () => {
    const result = formatINR(123456.78);
    expect(result).toContain("1,23,456.78");
  });

  it("formats zero", () => {
    expect(formatINR(0)).toContain("0.00");
  });

  it("formats negative values", () => {
    const result = formatINR(-5000);
    expect(result).toContain("5,000.00");
  });
});

describe("formatNumber", () => {
  it("uses Indian grouping", () => {
    expect(formatNumber(1234567)).toBe("12,34,567");
  });

  it("formats small numbers", () => {
    expect(formatNumber(999)).toBe("999");
  });
});

describe("formatPercent", () => {
  it("formats decimal as percent", () => {
    const result = formatPercent(0.1234);
    expect(result).toContain("12.34");
    expect(result).toContain("%");
  });
});

describe("formatChange", () => {
  it("adds + for positive", () => {
    expect(formatChange(2.45)).toBe("+2.45%");
  });

  it("shows - for negative", () => {
    expect(formatChange(-1.23)).toBe("-1.23%");
  });

  it("handles zero", () => {
    expect(formatChange(0)).toBe("+0.00%");
  });
});

describe("formatCompact", () => {
  it("formats crores", () => {
    expect(formatCompact(25000000)).toBe("2.5Cr");
  });

  it("formats lakhs", () => {
    expect(formatCompact(500000)).toBe("5.0L");
  });

  it("formats thousands", () => {
    expect(formatCompact(8500)).toBe("8.5K");
  });

  it("formats small numbers", () => {
    expect(formatCompact(42)).toBe("42");
  });

  it("handles negative", () => {
    expect(formatCompact(-1500000)).toBe("-15.0L");
  });
});

describe("clamp", () => {
  it("clamps below min", () => {
    expect(clamp(-5, 0, 100)).toBe(0);
  });

  it("clamps above max", () => {
    expect(clamp(150, 0, 100)).toBe(100);
  });

  it("returns value in range", () => {
    expect(clamp(50, 0, 100)).toBe(50);
  });

  it("handles edge: value equals min", () => {
    expect(clamp(0, 0, 100)).toBe(0);
  });

  it("handles edge: value equals max", () => {
    expect(clamp(100, 0, 100)).toBe(100);
  });
});
