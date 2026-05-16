import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react";

import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { programsPage } from "@/content/programs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: programsPage.title,
  description: programsPage.intro,
  path: "/programs/",
  keywords: ["Nturi Wenyine program", "You Are Not Alone", "student sponsorship Rwanda"],
});

export default function ProgramsPage() {
  const { program } = programsPage;

  return (
    <PageShell
      eyebrow={programsPage.eyebrow}
      title={programsPage.title}
      description={programsPage.intro}
    >
      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <Card className="rounded-lg">
            <CardContent className="space-y-4 p-6">
              <p className="text-sm font-semibold uppercase text-primary">
                {program.subtitle}
              </p>
              <h2 className="text-2xl font-semibold">{program.title}</h2>
              <p className="leading-7 text-muted-foreground">
                {program.summary}
              </p>
              <Button asChild>
                <Link href="/donation">
                  Get Involved
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <div className="grid gap-3 sm:grid-cols-2">
            {program.focusAreas.map((area) => (
              <div
                key={area}
                className="flex items-start gap-3 border-l-2 border-primary bg-muted p-4"
              >
                <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="text-sm font-medium">{area}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Program Timeline</h2>
          <div className="space-y-3">
            {program.timeline.map((item) => (
              <div
                key={item.year}
                className="grid gap-3 border-l-2 border-primary bg-card p-5 shadow-sm sm:grid-cols-[5rem_1fr]"
              >
                <p className="text-xl font-semibold text-primary">
                  {item.year}
                </p>
                <p className="leading-7 text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14 bg-foreground p-6 text-background md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Ways to help</h2>
            <p className="mt-2 text-background/72">
              Support can go directly toward school fees, study materials, or
              student sponsorship.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {program.waysToHelp.map((way) => (
              <span
                key={way}
                className="bg-background/10 px-3 py-2 text-sm font-medium"
              >
                {way}
              </span>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
