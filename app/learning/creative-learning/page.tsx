import type { Metadata } from "next";

import { ComingSoonPage } from "@/components/sections/coming-soon-page";
import { comingSoonPages } from "@/content/coming-soon";
import { pageMetadata } from "@/lib/seo";

const page = comingSoonPages.creativeLearning;

export const metadata: Metadata = pageMetadata({
  title: `${page.title} | Coming Soon`,
  description: page.description,
  path: page.path,
  keywords: ["creative learning", "Oleander creative learning"],
});

export default function CreativeLearningPage() {
  return <ComingSoonPage page={page} />;
}
