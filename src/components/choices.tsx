export type Choice = {
  readonly title: string;
  readonly text: string;
  readonly turnedDown?: string;
};

/** A list of decisions, each with what was turned down for it. */
export function Choices({ items }: { items: readonly Choice[] }) {
  return (
    <ul className="space-y-8">
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-ink-soft">{item.text}</p>
          {item.turnedDown && (
            <p className="mt-2 text-base leading-relaxed text-ink-soft">
              <span className="font-semibold text-ink">What I turned down: </span>
              {item.turnedDown}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
