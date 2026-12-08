export type EstimatorValues = {
  plansPerWeek: number;
  sheetsPerMonth: number;
  decksPerMonth: number;
  planMinutes: number;
  sheetMinutes: number;
  deckMinutes: number;
  toolMinutes: number;
};

export const estimatorDefaults: EstimatorValues = {
  plansPerWeek: 4,
  sheetsPerMonth: 2,
  decksPerMonth: 4,
  planMinutes: 40,
  sheetMinutes: 55,
  deckMinutes: 90,
  toolMinutes: 4,
};

export function estimateMonthlyHoursSaved(values: EstimatorValues) {
  const monthlyPlans = values.plansPerWeek * (52 / 12);
  const totalFiles = monthlyPlans + values.sheetsPerMonth + values.decksPerMonth;
  const usualMinutes =
    monthlyPlans * values.planMinutes +
    values.sheetsPerMonth * values.sheetMinutes +
    values.decksPerMonth * values.deckMinutes;
  const assumedToolMinutes = totalFiles * values.toolMinutes;

  return Math.max(0, (usualMinutes - assumedToolMinutes) / 60);
}