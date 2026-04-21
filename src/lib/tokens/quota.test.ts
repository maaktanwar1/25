import { describe, expect, it } from "vitest";
import { DAILY_QUOTA, QuotaExceededError } from "./quota";

describe("DAILY_QUOTA", () => {
  it("defines quotas for all plans", () => {
    expect(DAILY_QUOTA.free).toBe(50);
    expect(DAILY_QUOTA.pro).toBe(500);
    expect(DAILY_QUOTA.premium).toBe(2000);
  });

  it("has exactly 3 plans", () => {
    expect(Object.keys(DAILY_QUOTA)).toHaveLength(3);
  });
});

describe("QuotaExceededError", () => {
  it("creates with used and limit", () => {
    const err = new QuotaExceededError(50, 50);
    expect(err.used).toBe(50);
    expect(err.limit).toBe(50);
    expect(err.message).toBe("Token quota exceeded: 50/50");
    expect(err.name).toBe("QuotaExceededError");
  });

  it("is an instance of Error", () => {
    const err = new QuotaExceededError(100, 50);
    expect(err).toBeInstanceOf(Error);
  });
});
