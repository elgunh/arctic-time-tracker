import { describe, it, expect } from "vitest";
import { parseHHMM, formatMinutesToHHMM, formatElapsedSeconds } from "../time";

describe("parseHHMM", () => {
  it("parses valid hh:mm strings", () => {
    expect(parseHHMM("01:30")).toBe(90);
    expect(parseHHMM("0:00")).toBe(0);
    expect(parseHHMM("0:59")).toBe(59);
    expect(parseHHMM("10:15")).toBe(615);
    expect(parseHHMM("100:00")).toBe(6000);
  });
  it("returns null for invalid formats", () => {
    expect(parseHHMM("")).toBeNull();
    expect(parseHHMM("abc")).toBeNull();
    expect(parseHHMM("1:60")).toBeNull();
    expect(parseHHMM("1:5")).toBeNull();
    expect(parseHHMM(":30")).toBeNull();
  });
  it("trims whitespace", () => { expect(parseHHMM("  01:30  ")).toBe(90); });
});

describe("formatMinutesToHHMM", () => {
  it("formats minutes correctly", () => {
    expect(formatMinutesToHHMM(0)).toBe("00:00");
    expect(formatMinutesToHHMM(5)).toBe("00:05");
    expect(formatMinutesToHHMM(60)).toBe("01:00");
    expect(formatMinutesToHHMM(90)).toBe("01:30");
  });
});

describe("formatElapsedSeconds", () => {
  it("formats seconds correctly", () => {
    expect(formatElapsedSeconds(0)).toBe("00:00:00");
    expect(formatElapsedSeconds(61)).toBe("00:01:01");
    expect(formatElapsedSeconds(3661)).toBe("01:01:01");
  });
});
