import type { Metadata } from "next";

import { GsapExperience } from "@/components/animation/gsap-experience";
import { DayAtOleander } from "@/modules/home/day-at-oleander";
import { FeaturedEventsHero } from "@/modules/home/featured-events-hero";
import { HomeHighlights } from "@/modules/home/home-highlights";
import { SchoolSnapshot } from "@/modules/home/school-snapshot";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Nursery and Primary School in Masaka, Kigali",
  description:
    "Oleander Nursery and Primary School provides nursery and primary education in Gitaraga - Masaka, Kicukiro, Kigali.",
  path: "/",
  keywords: [
    "Oleander Nursery and Primary School",
    "nursery school Masaka",
    "primary school Masaka",
    "school in Kicukiro",
  ],
});

export default function Home() {
  return (
    <GsapExperience>
      <main className="flex-1">
        <FeaturedEventsHero />
        <SchoolSnapshot />
        <DayAtOleander />
        <HomeHighlights />
      </main>
    </GsapExperience>
  );
}
