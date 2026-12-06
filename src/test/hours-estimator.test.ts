import { describe, expect, it } from "vitest";

import { estimateMonthlyHoursSaved } from "@/components/landing/hours-estimator";

describe("monthly hours estimate", () => {
  it("converts the entered monthly workload and editable time assumptions to hours", () => {
    const result = estimateMonthlyHoursSaved({
      plansPerWeek: 1,
      sheetsPerMonth: 1,
      decksPerMonth: 1,
      planMinutes: 40,
      sheetMinutes: 55,
      deckMinutes: 90,
      toolMinutes: 5,
    });

    expect(result).toBeCloseTo(5.1944, 3);
  });

  it("never reports negative hours when the assumed tool time is longer", () => {
    const result = estimateMonthlyHoursSaved({
      plansPerWeek: 0,
      sheetsPerMonth: 1,
      decksPerMonth: 0,
      planMinutes: 40,
      sheetMinutes: 5,
      deckMinutes: 90,
      toolMinutes: 10,
    });

    expect(result).toBe(0);
  });
});