"use client";

import { useState } from "react";
import { Button } from "@/design-system";

export function SoftPress() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
      <Button onClick={() => setCount((value) => value + 1)}>Press me</Button>
      <p className="text-muted tabular-nums" aria-live="polite">
        Presses: <span className="text-ink">{count}</span>
      </p>
    </div>
  );
}
