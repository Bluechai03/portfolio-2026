import type { ReactNode } from "react";

/** A section of a page, with the heading beside the text on a wide screen. */
export function PageArticle({ id, title, note, children }: { id: string; title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <article id={id} className="border-t-2 border-line pt-10">
      <div className="grid gap-6 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:gap-12">
        <div>
          <h2 className="font-display text-2xl leading-tight text-balance md:text-3xl">{title}</h2>
          {note}
        </div>
        <div className="max-w-2xl min-w-0">{children}</div>
      </div>
    </article>
  );
}
