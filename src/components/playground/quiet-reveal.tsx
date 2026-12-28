"use client";

import { useId, useState, type CSSProperties } from "react";

const items = [
  "Clear hierarchy before decoration",
  "Motion that explains state, not noise",
  "Focus rings that survive real keyboards",
] as const;

export function QuietReveal() {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [cycle, setCycle] = useState(0);

  function toggle() {
    setOpen((current) => {
      const next = !current;
      if (next) {
        setCycle((value) => value + 1);
      }
      return next;
    });
  }

  return (
    <div className="space-y-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={toggle}
        className="font-semibold"
      >
        <span className="link-underline">{open ? "Hide the lines" : "Show the lines"}</span>
      </button>

      {open ? (
        <ul key={cycle} id={listId} className="space-y-3">
          {items.map((item, index) => (
            <li
              key={item}
              className="reveal-item rounded-sm bg-mint px-4 py-3"
              style={{ "--reveal-index": index } as CSSProperties}
            >
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
