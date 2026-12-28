import { LinkRow } from "@/components/link-row";
import { PhoneSync } from "@/components/phone-sync";

type SharedCountdownProps = {
  how: {
    readonly label: string;
    readonly text: string;
    readonly code: string;
    readonly links: readonly { readonly label: string; readonly href: string }[];
  };
};

/** The three phones, with the function that fixes them folded away underneath. */
export function SharedCountdown({ how }: SharedCountdownProps) {
  return (
    <div className="pt-6">
      <PhoneSync />
      <details>
        <summary>{how.label}</summary>
        <p>{how.text}</p>
        <pre><code>{how.code}</code></pre>
        <LinkRow links={how.links} />
      </details>
    </div>
  );
}
