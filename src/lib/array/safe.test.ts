import { describe, expect, it } from "vitest";
import { avg, max, min, sum } from "./safe";

describe("sum", () => {
  it("sums numbers", () => {
    expect(sum([1, 2, 3])).toBe(6);
  });

  it("returns 0 for empty array", () => {
    expect(sum([])).toBe(0);
  });

  it("handles negative numbers", () => {
    expect(sum([-1, 2, -3])).toBe(-2);
  });

  it("handles single element", () => {
    expect(sum([42])).toBe(42);
  });
});

describe("max", () => {
  it("returns the largest number", () => {
    expect(max([1, 5, 3])).toBe(5);
  });

  it("returns null for empty array", () => {
    expect(max([])).toBeNull();
  });

  it("handles negative numbers", () => {
    expect(max([-10, -5, -1])).toBe(-1);
  });
});

describe("min", () => {
  it("returns the smallest number", () => {
    expect(min([1, 5, 3])).toBe(1);
  });

  it("returns null for empty array", () => {
    expect(min([])).toBeNull();
  });

  it("handles negative numbers", () => {
    expect(min([-10, -5, -1])).toBe(-10);
  });
});

describe("avg", () => {
  it("computes average", () => {
    expect(avg([2, 4, 6])).toBe(4);
  });

  it("returns null for empty array", () => {
    expect(avg([])).toBeNull();
  });

  it("handles single element", () => {
    expect(avg([7])).toBe(7);
  });

  it("handles decimals", () => {
    expect(avg([1, 2])).toBe(1.5);
  });
});
