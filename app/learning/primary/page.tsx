import type { Metadata } from "next";

import { ComingSoonPage } from "@/components/sections/coming-soon-page";
import { comingSoonPages } from "@/content/coming-soon";
import { pageMetadata } from "@/lib/seo";

const page = comingSoonPages.primary;

export const metadata: Metadata = pageMetadata({
  title: "Primary",
  description: page.description,
  path: page.path,
  keywords: [
    "Oleander primary",
    "primary school Kigali",
    "primary school Masaka",
    "primary education Kigali",
  ],
});

export default function PrimaryPage() {
  return <ComingSoonPage page={page} />;
}
