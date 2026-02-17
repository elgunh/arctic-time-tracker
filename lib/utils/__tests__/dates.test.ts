import { describe, it, expect } from "vitest";
import { getLocalDateString, getWeekRange, getMonthRange } from "../dates";

describe("getLocalDateString", () => {
  it("returns YYYY-MM-DD format", () => {
    expect(getLocalDateString(new Date(2026, 1, 17))).toBe("2026-02-17");
  });
  it("uses current date when no argument", () => {
    expect(getLocalDateString()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("getWeekRange", () => {
  it("returns Mon-Sun range", () => {
    const range = getWeekRange(new Date(2026, 1, 17));
    expect(range.start).toBe("2026-02-16");
    expect(range.end).toBe("2026-02-22");
  });
});

describe("getMonthRange", () => {
  it("returns full month range", () => {
    const range = getMonthRange(new Date(2026, 1, 17));
    expect(range.start).toBe("2026-02-01");
    expect(range.end).toBe("2026-02-28");
  });
});
