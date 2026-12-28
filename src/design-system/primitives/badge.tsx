import type { ReactNode } from "react";

/** A small paper label, for the status of something. */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex -rotate-1 items-center rounded-sm bg-mint px-2.5 py-1 text-sm font-bold text-ground">
      {children}
    </span>
  );
}
