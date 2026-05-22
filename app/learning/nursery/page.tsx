import type { Metadata } from "next";

import { ComingSoonPage } from "@/components/sections/coming-soon-page";
import { comingSoonPages } from "@/content/coming-soon";
import { pageMetadata } from "@/lib/seo";

const page = comingSoonPages.nursery;

export const metadata: Metadata = pageMetadata({
  title: "Nursery",
  description: page.description,
  path: page.path,
  keywords: [
    "Oleander nursery",
    "nursery school Kigali",
    "early childhood education Kigali",
    "nursery school Masaka",
  ],
});

export default function NurseryPage() {
  return <ComingSoonPage page={page} />;
}
