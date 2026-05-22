import type { Metadata } from "next";

import { ComingSoonPage } from "@/components/sections/coming-soon-page";
import { comingSoonPages } from "@/content/coming-soon";
import { pageMetadata } from "@/lib/seo";

const page = comingSoonPages.parents;

export const metadata: Metadata = pageMetadata({
  title: "Parents",
  description: page.description,
  path: page.path,
  keywords: [
    "Oleander parents",
    "school parent information",
    "parent communication Kigali",
    "school updates for parents",
  ],
});

export default function ParentsPage() {
  return <ComingSoonPage page={page} />;
}
