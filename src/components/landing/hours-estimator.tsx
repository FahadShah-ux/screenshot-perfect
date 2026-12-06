import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { estimatorDefaults, estimateMonthlyHoursSaved, type EstimatorValues } from "@/components/landing/hours-estimator";

type NumericField = keyof EstimatorValues;

const fieldLabels: Record<NumericField, string> = {
  plansPerWeek: "Lesson plans per week",
  sheetsPerMonth: "Marks sheets per month",
  decksPerMonth: "Slide decks per month",
  planMinutes: "Minutes for a lesson plan",
  sheetMinutes: "Minutes for a marks sheet",
  deckMinutes: "Minutes for a slide deck",
  toolMinutes: "Assumed tool time per finished file",
};

export function HoursEstimator() {
  const [values, setValues] = useState<EstimatorValues>(estimatorDefaults);
  const estimatedHours = estimateMonthlyHoursSaved(values);

  const updateValue = (field: NumericField, rawValue: string) => {
    const parsed = Number(rawValue);
    setValues((current) => ({
      ...current,
      [field]: Number.isFinite(parsed) ? Math.max(0, parsed) : 0,
    }));
  };

  return (
    <section className="estimator-section" id="estimator" aria-labelledby="estimator-heading">
      <div className="page-width estimator-layout">
        <div className="estimator-intro">
          <p className="eyebrow">A small free sample</p>
          <h2 id="estimator-heading">What could your prep time look like?</h2>
          <p>Adjust the numbers to match the work you do in a typical month.</p>
          <p className="script-note">Your time, your estimate.</p>
        </div>

        <div className="estimator-panel">
          <div className="estimator-fields">
            <fieldset className="estimator-fieldset">
              <legend>How much do you make?</legend>
              <NumberField id="plans-per-week" field="plansPerWeek" unit="plans / week" value={values.plansPerWeek} onChange={updateValue} />
              <NumberField id="sheets-per-month" field="sheetsPerMonth" unit="sheets / month" value={values.sheetsPerMonth} onChange={updateValue} />
              <NumberField id="decks-per-month" field="decksPerMonth" unit="decks / month" value={values.decksPerMonth} onChange={updateValue} />
            </fieldset>
            <fieldset className="estimator-fieldset">
              <legend>How long does each usually take?</legend>
              <NumberField id="plan-minutes" field="planMinutes" unit="minutes / plan" value={values.planMinutes} onChange={updateValue} />
              <NumberField id="sheet-minutes" field="sheetMinutes" unit="minutes / sheet" value={values.sheetMinutes} onChange={updateValue} />
              <NumberField id="deck-minutes" field="deckMinutes" unit="minutes / deck" value={values.deckMinutes} onChange={updateValue} />
              <NumberField id="tool-minutes" field="toolMinutes" unit="minutes / file" value={values.toolMinutes} onChange={updateValue} />
            </fieldset>
          </div>
          <div className="estimator-result">
            <p className="result-label">Your estimated time back each month</p>
            <p className="result-number" aria-live="polite"><span>{estimatedHours.toFixed(1)}</span> <b>hours</b></p>
            <p className="result-caveat">A personal estimate, based on the values you entered.</p>
          </div>
          <p className="estimator-note">This is your own estimate, change the minutes to match you.</p>
        </div>
      </div>
    </section>
  );
}

function NumberField({
  id,
  field,
  unit,
  value,
  onChange,
}: {
  id: string;
  field: NumericField;
  unit: string;
  value: number;
  onChange: (field: NumericField, rawValue: string) => void;
}) {
  return (
    <div className="number-field">
      <Label htmlFor={id}>{fieldLabels[field]}</Label>
      <div className="number-field-input">
        <Input
          id={id}
          type="number"
          inputMode="numeric"
          min="0"
          step="1"
          value={value}
          onChange={(event) => onChange(field, event.currentTarget.value)}
        />
        <span>{unit}</span>
      </div>
    </div>
  );
}