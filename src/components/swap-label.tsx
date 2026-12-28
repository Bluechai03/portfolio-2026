/** The words on a button that changes them. The other words are there but hidden, to keep the width the same. */
export function SwapLabel<Label extends string>({ labels, current }: { labels: readonly Label[]; current: Label }) {
  return (
    <span className="swap-label">
      {labels.map((label) => (
        <span key={label} aria-hidden={label === current ? undefined : true}>
          {label}
        </span>
      ))}
    </span>
  );
}
