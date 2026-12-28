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
          <h3 className="text-xl leading-snug font-bold">{item.title}</h3>
          <p className="mt-2">{item.text}</p>
          {item.turnedDown && (
            <p className="mt-2">
              <span className="font-semibold">What I didn&apos;t go with: </span>
              {item.turnedDown}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
