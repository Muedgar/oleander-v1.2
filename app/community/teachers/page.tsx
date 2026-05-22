import type { Metadata } from "next";

import { ComingSoonPage } from "@/components/sections/coming-soon-page";
import { comingSoonPages } from "@/content/coming-soon";
import { pageMetadata } from "@/lib/seo";

const page = comingSoonPages.teachers;

export const metadata: Metadata = pageMetadata({
  title: "Teachers",
  description: page.description,
  path: page.path,
  keywords: [
    "Oleander teachers",
    "school teachers Kigali",
    "classroom support",
    "teaching staff",
  ],
});

export default function TeachersPage() {
  return <ComingSoonPage page={page} />;
}
