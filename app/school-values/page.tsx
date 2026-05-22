import type { Metadata } from "next";
import { ArrowRightIcon, LeafIcon } from "lucide-react";

import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { Container } from "@/components/layout/container";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";
import { schoolValuesPage } from "@/content/school-values";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: schoolValuesPage.title,
  description: schoolValuesPage.intro,
  path: "/school-values/",
  keywords: [
    "Oleander values",
    "school values Kigali",
    "wisdom knowledge integrity",
    "primary school values",
    "nursery school values",
  ],
});

export default function SchoolValuesPage() {
  return (
    <main className="flex-1">
      <section className="bg-background py-20 md:py-32">
        <Container>
          <RevealOnScroll className="max-w-6xl space-y-8">
            <p className="max-w-max border-l-2 border-accent bg-muted px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {schoolValuesPage.eyebrow}
            </p>
            <h1 className="max-w-5xl text-6xl font-semibold leading-[0.92] tracking-tight md:text-8xl lg:text-[8.5rem]">
              {schoolValuesPage.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-2xl md:leading-10">
              {schoolValuesPage.intro}
            </p>
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-foreground py-16 text-background md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <RevealOnScroll className="space-y-6">
            <span className="flex size-14 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <LeafIcon className="size-6" />
            </span>
            <h2 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl">
              {schoolValuesPage.hero.title}
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={120}>
            <p className="max-w-2xl text-xl leading-9 text-background/76 md:text-2xl md:leading-10">
              {schoolValuesPage.hero.body}
            </p>
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-muted/70 py-16 md:py-28">
        <Container className="space-y-10">
          {schoolValuesPage.families.map((family, index) => (
            <RevealOnScroll key={family.title} delay={index * 75}>
              <article className="grid gap-6 border-t border-foreground/12 py-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    0{index + 1}
                  </p>
                  <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                    {family.title}
                  </h2>
                </div>
                <div className="space-y-5">
                  <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
                    {family.body}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {family.values.map((value) => (
                      <span
                        key={value}
                        className="border border-primary/25 bg-background/70 px-3 py-2 text-sm font-medium text-foreground"
                      >
                        {value}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </Container>
      </section>

      <section className="bg-background py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <RevealOnScroll>
            <p className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              {schoolValuesPage.closingLine}
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={120} className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <ScrollResetLink href="/student-life">
                See Life at Oleander
                <ArrowRightIcon className="size-4" />
              </ScrollResetLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <ScrollResetLink href="/admission-process">
                Begin Admission
              </ScrollResetLink>
            </Button>
          </RevealOnScroll>
        </Container>
      </section>
    </main>
  );
}
