import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDaysIcon, MapPinIcon } from "lucide-react";

import { PageShell } from "@/components/layout/page-shell";
import { currentEvents } from "@/content/current-events";
import { studentLifePage } from "@/content/student-life";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: studentLifePage.title,
  description: studentLifePage.intro,
  path: "/student-life/",
  keywords: ["Oleander student life", "school events Kigali", "talent show Kigali", "graduation Rwanda"],
});

export default function StudentLifePage() {
  return (
    <PageShell
      eyebrow={studentLifePage.eyebrow}
      title={studentLifePage.title}
      description={studentLifePage.intro}
    >
      <section className="grid gap-4 md:grid-cols-2">
        {studentLifePage.sections.map((section) => (
          <article key={section.title} className="bg-muted p-6">
            <h2 className="text-2xl font-semibold">{section.title}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              {section.body}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-12">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-primary">
              Current events
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Featured school events
            </h2>
          </div>
          <Link
            href="/admission-process"
            className="text-sm font-semibold text-primary hover:text-foreground"
          >
            Ask about admission
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {currentEvents.map((event) => (
            <article key={event.title} className="overflow-hidden bg-card shadow-sm">
              <div className="relative aspect-[16/10] bg-foreground">
                <Image
                  src={event.image.src}
                  alt={event.image.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
              <div className="space-y-3 p-5">
                <p className="text-xs font-semibold uppercase text-primary">
                  {event.category}
                </p>
                <h3 className="text-xl font-semibold">{event.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {event.summary}
                </p>
                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                  {event.displayDate ? (
                    <span className="inline-flex items-center gap-2">
                      <CalendarDaysIcon className="size-4 text-primary" />
                      {event.displayDate}
                    </span>
                  ) : null}
                  {event.location ? (
                    <span className="inline-flex items-center gap-2">
                      <MapPinIcon className="size-4 text-primary" />
                      {event.location}
                    </span>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {studentLifePage.featuredImages.map((image) => (
          <div key={image.src} className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </section>
    </PageShell>
  );
}
