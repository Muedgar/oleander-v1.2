import type { Metadata } from "next";

import { ComingSoonPage } from "@/components/sections/coming-soon-page";
import { comingSoonPages } from "@/content/coming-soon";
import { pageMetadata } from "@/lib/seo";

const page = comingSoonPages.parents;

export const metadata: Metadata = pageMetadata({
  title: `${page.title} | Coming Soon`,
  description: page.description,
  path: page.path,
  keywords: ["Oleander parents", "school parent resources"],
});

export default function ParentsPage() {
  return <ComingSoonPage page={page} />;
}
