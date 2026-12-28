"use client";

const steps = ["Start", "Details", "Review", "Confirm"] as const;

export function FocusPath() {
  return (
    <div className="flex flex-wrap gap-3" role="group" aria-label="Focus path steps">
      {steps.map((step, index) => (
        <button
          key={step}
          type="button"
          className="rounded-sm border-2 border-ground px-4 py-2.5 font-semibold hover:bg-accent focus-visible:bg-accent"
        >
          <span className="mr-2 text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
          {step}
        </button>
      ))}
    </div>
  );
}
