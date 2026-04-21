import { describe, expect, it } from "vitest";
import {
  getISTTime,
  getLotSize,
  isMarketOpen,
  isTradingDay,
  isValidStrike,
  MARKET_CLOSE_HOUR,
  MARKET_CLOSE_MINUTE,
  MARKET_OPEN_HOUR,
  MARKET_OPEN_MINUTE,
  SEBI_DISCLAIMER,
  toISTDateKey,
} from "./sebi";

describe("market hours constants", () => {
  it("opens at 9:15", () => {
    expect(MARKET_OPEN_HOUR).toBe(9);
    expect(MARKET_OPEN_MINUTE).toBe(15);
  });

  it("closes at 15:30", () => {
    expect(MARKET_CLOSE_HOUR).toBe(15);
    expect(MARKET_CLOSE_MINUTE).toBe(30);
  });
});

describe("isTradingDay", () => {
  it("returns false for Saturday", () => {
    // 2026-04-18 is a Saturday
    expect(isTradingDay(new Date("2026-04-18T00:00:00Z"))).toBe(false);
  });

  it("returns false for Sunday", () => {
    // 2026-04-19 is a Sunday
    expect(isTradingDay(new Date("2026-04-19T00:00:00Z"))).toBe(false);
  });

  it("returns true for a regular weekday", () => {
    // 2026-04-20 is a Monday (not a holiday)
    expect(isTradingDay(new Date("2026-04-20T00:00:00Z"))).toBe(true);
  });

  it("returns false for Republic Day", () => {
    expect(isTradingDay(new Date("2026-01-26T00:00:00Z"))).toBe(false);
  });

  it("returns false for Independence Day", () => {
    expect(isTradingDay(new Date("2026-08-15T00:00:00Z"))).toBe(false);
  });
});

describe("isMarketOpen", () => {
  it("returns true during market hours on a weekday", () => {
    // 2026-04-20 Monday, 10:00 IST = 04:30 UTC
    const date = new Date("2026-04-20T04:30:00Z");
    expect(isMarketOpen(date)).toBe(true);
  });

  it("returns false before market opens", () => {
    // 2026-04-20 Monday, 09:00 IST = 03:30 UTC
    const date = new Date("2026-04-20T03:30:00Z");
    expect(isMarketOpen(date)).toBe(false);
  });

  it("returns false after market closes", () => {
    // 2026-04-20 Monday, 15:30 IST = 10:00 UTC
    const date = new Date("2026-04-20T10:00:00Z");
    expect(isMarketOpen(date)).toBe(false);
  });

  it("returns false on weekends", () => {
    // 2026-04-18 Saturday, 10:00 IST
    const date = new Date("2026-04-18T04:30:00Z");
    expect(isMarketOpen(date)).toBe(false);
  });
});

describe("getISTTime", () => {
  it("converts UTC to IST hours/minutes", () => {
    // 00:00 UTC = 05:30 IST
    const result = getISTTime(new Date("2026-01-01T00:00:00Z"));
    expect(result.hours).toBe(5);
    expect(result.minutes).toBe(30);
  });

  it("handles wrap-around past midnight", () => {
    // 20:00 UTC = 01:30 IST next day
    const result = getISTTime(new Date("2026-01-01T20:00:00Z"));
    expect(result.hours).toBe(1);
    expect(result.minutes).toBe(30);
  });
});

describe("toISTDateKey", () => {
  it("returns YYYY-MM-DD in IST", () => {
    // 2026-04-19 23:00 UTC = 2026-04-20 04:30 IST
    const result = toISTDateKey(new Date("2026-04-19T23:00:00Z"));
    expect(result).toBe("2026-04-20");
  });
});

describe("getLotSize", () => {
  it("returns known lot sizes", () => {
    expect(getLotSize("NIFTY")).toBe(25);
    expect(getLotSize("BANKNIFTY")).toBe(15);
    expect(getLotSize("FINNIFTY")).toBe(25);
  });

  it("is case-insensitive", () => {
    expect(getLotSize("nifty")).toBe(25);
    expect(getLotSize("BankNifty")).toBe(15);
  });

  it("defaults to 1 for unknown", () => {
    expect(getLotSize("RELIANCE")).toBe(1);
  });
});

describe("isValidStrike", () => {
  it("validates NIFTY strikes at 50 intervals", () => {
    expect(isValidStrike("NIFTY", 18000)).toBe(true);
    expect(isValidStrike("NIFTY", 18050)).toBe(true);
    expect(isValidStrike("NIFTY", 18025)).toBe(false);
  });

  it("validates BANKNIFTY strikes at 100 intervals", () => {
    expect(isValidStrike("BANKNIFTY", 43000)).toBe(true);
    expect(isValidStrike("BANKNIFTY", 43050)).toBe(false);
  });
});

describe("SEBI_DISCLAIMER", () => {
  it("contains required text", () => {
    expect(SEBI_DISCLAIMER).toContain("market risks");
    expect(SEBI_DISCLAIMER).toContain("SEBI");
  });
});
