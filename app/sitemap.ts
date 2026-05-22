import type { MetadataRoute } from "next";

import { comingSoonPages } from "@/content/coming-soon";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const routes = [
  "/",
  "/programs/",
  "/admission-process/",
  "/school-values/",
  "/student-life/",
  "/donation/",
];

const comingSoonRoutes = Object.values(comingSoonPages).map((page) => page.path);
const comingSoonRouteSet = new Set<string>(comingSoonRoutes);

export default function sitemap(): MetadataRoute.Sitemap {
  return [...routes, ...comingSoonRoutes].map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: comingSoonRouteSet.has(route) ? 0.35 : route === "/" ? 1 : 0.8,
  }));
}
