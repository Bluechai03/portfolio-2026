"use client";

import { useEffect, useState } from "react";
import { SwapLabel } from "@/components/swap-label";
import { Button } from "@/design-system";

const LABELS = { ready: "Copy email", copied: "Copied", failed: "Couldn't copy" };

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<keyof typeof LABELS>("ready");

  useEffect(() => {
    if (status === "ready") return;
    const timeout = setTimeout(() => setStatus("ready"), 1800);
    return () => clearTimeout(timeout);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <Button variant="dark" onClick={copy}>
      <span aria-live="polite">
        <SwapLabel labels={Object.values(LABELS)} current={LABELS[status]} />
      </span>
    </Button>
  );
}
