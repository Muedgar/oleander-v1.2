import type { Metadata } from "next";

import { GsapExperience } from "@/components/animation/gsap-experience";
import { DayAtOleander } from "@/modules/home/day-at-oleander";
import { FeaturedEventsHero } from "@/modules/home/featured-events-hero";
import { HomeHighlights } from "@/modules/home/home-highlights";
import { SchoolSnapshot } from "@/modules/home/school-snapshot";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} | ${site.tagline}`,
  description:
    "Discover Oleander Nursery and Primary School in Kigali, Rwanda, including current events, admissions, student life, school values, and the Nturi Wenyine program.",
  path: "/",
  keywords: ["Oleander school events", "Kigali nursery and primary school"],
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
