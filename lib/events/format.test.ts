import { describe, it, expect } from "vitest";
import { formatEventDate, formatEventTime, formatRelativeDay } from "./format";

describe("formatEventTime", () => {
  it("renders a single start time when no end", () => {
    expect(formatEventTime("2026-06-20T18:00:00Z", null)).toBe("6:00 PM (UTC)");
  });
  it("renders a range when end is present", () => {
    expect(formatEventTime("2026-06-20T18:00:00Z", "2026-06-20T20:30:00Z")).toBe(
      "6:00 PM – 8:30 PM (UTC)",
    );
  });
});

describe("formatEventDate", () => {
  it("formats a UTC date as weekday, month day", () => {
    const out = formatEventDate("2026-06-20T18:00:00Z");
    expect(out).toContain("June");
    expect(out).toContain("20");
  });
});

describe("formatRelativeDay", () => {
  const now = new Date("2026-06-20T12:00:00Z");
  const weekdays = [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
  ];

  it("returns Today for same UTC day", () => {
    expect(formatRelativeDay("2026-06-20T18:00:00Z", now)).toBe("Today");
  });
  it("returns Tomorrow for next UTC day", () => {
    expect(formatRelativeDay("2026-06-21T09:00:00Z", now)).toBe("Tomorrow");
  });
  it("returns a weekday name within the next week", () => {
    expect(weekdays).toContain(formatRelativeDay("2026-06-23T09:00:00Z", now));
  });
  it("returns a short date beyond a week", () => {
    expect(formatRelativeDay("2026-07-30T09:00:00Z", now)).toBe("Jul 30");
  });
});
