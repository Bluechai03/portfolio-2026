import type { Metadata } from "next";
import { EarlyBootsPage } from "@/components/early-boots-page";
import { earlyBoots } from "@/content/early-boots";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: `${earlyBoots.title} — ${site.name}`,
  description: earlyBoots.support,
  path: earlyBoots.path,
});

export default function Page() {
  return <EarlyBootsPage />;
}
