import { describe, expect, it } from "vitest";
import { formatObservationTimestampDisplay } from "./formatObservationTimestampDisplay";

describe("observation timestamp display", () => {
  it("formats stored ISO timestamps in Dutch day-month-year order", () => {
    expect(formatObservationTimestampDisplay("2024-03-15T14:30:05.000Z")).toBe(
      "15-03-2024 14:30:05"
    );
    expect(formatObservationTimestampDisplay("2024-03-15T14:30:05")).toBe(
      "15-03-2024 14:30:05"
    );
  });

  it("keeps the stored clock values instead of shifting the timezone", () => {
    const formatted = formatObservationTimestampDisplay(
      "2024-06-01T22:15:00.000Z"
    );

    expect(formatted).toBe("01-06-2024 22:15:00");
    expect(formatted).not.toContain("2024-06-01");
    expect(formatted).not.toContain("T22");
  });

  it("formats a date-only value without inventing a time", () => {
    expect(formatObservationTimestampDisplay("2024-03-15")).toBe("15-03-2024");
  });

  it("returns a dash when the stored value is missing or unreadable", () => {
    expect(formatObservationTimestampDisplay("")).toBe("-");
    expect(formatObservationTimestampDisplay(null)).toBe("-");
    expect(formatObservationTimestampDisplay("not-a-date")).toBe("-");
  });
});
