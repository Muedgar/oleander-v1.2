import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRightIcon, CheckCircle2Icon, HeartHandshakeIcon } from "lucide-react";

import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { Container } from "@/components/layout/container";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";
import { programsPage } from "@/content/programs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: programsPage.title,
  description: programsPage.intro,
  path: "/programs/",
  keywords: [
    "Nturi Wenyine program",
    "student support program",
    "student sponsorship Kigali",
    "school fees support Kigali",
    "learning materials support",
  ],
});

export default function ProgramsPage() {
  const { program } = programsPage;

  return (
    <main className="flex-1">
      <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-foreground text-background">
        <Image
          src={programsPage.hero.image.src}
          alt={programsPage.hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="hero-image-motion object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.19_0.04_150_/_0.88),oklch(0.19_0.04_150_/_0.5)_50%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-foreground/80 to-transparent" />

        <Container className="relative flex min-h-[calc(100svh-5rem)] items-end pb-12 pt-24 md:pb-16 lg:pb-20">
          <div className="hero-copy-motion max-w-5xl space-y-7">
            <p className="max-w-max border-l-2 border-accent bg-background/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-background/85 backdrop-blur">
              {programsPage.eyebrow}
            </p>
            <div className="space-y-5">
              <h1 className="max-w-5xl text-6xl font-semibold leading-[0.92] md:text-8xl lg:text-[8.5rem]">
                {programsPage.title}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-background/82 md:text-2xl md:leading-9">
                {programsPage.intro}
              </p>
            </div>
            <Button asChild size="lg" variant="brand" className="h-11 px-5">
              <ScrollResetLink href="/donation">
                Support the Program
                <ArrowRightIcon className="size-4" />
              </ScrollResetLink>
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 md:py-28">
        <Container>
          <RevealOnScroll className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <h2 className="max-w-5xl text-5xl font-semibold leading-[0.96] tracking-tight md:text-7xl lg:text-8xl">
              {programsPage.hero.title}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-2xl md:leading-10">
              {programsPage.hero.body}
            </p>
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-muted/70 py-16 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <RevealOnScroll className="space-y-6">
            <span className="flex size-14 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <HeartHandshakeIcon className="size-6" />
            </span>
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                {programsPage.story.eyebrow}
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                {programsPage.story.title}
              </h2>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={120} className="space-y-8">
            <p className="max-w-3xl text-xl leading-9 text-muted-foreground md:text-2xl md:leading-10">
              {programsPage.story.body}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {program.focusAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-start gap-3 border-l-2 border-primary bg-background/70 p-4"
                >
                  <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium">{area}</span>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-background py-16 md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <RevealOnScroll className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Program timeline
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              How the support program developed.
            </h2>
          </RevealOnScroll>

          <div className="space-y-4">
            {program.timeline.map((item, index) => (
              <RevealOnScroll key={item.year} delay={index * 65}>
                <article className="grid gap-4 border-t border-foreground/12 py-6 sm:grid-cols-[6rem_1fr]">
                  <p className="text-3xl font-semibold text-primary">
                    {item.year}
                  </p>
                  <p className="text-lg leading-8 text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="ways-to-help"
        className="scroll-mt-24 bg-foreground py-16 text-background md:py-24"
      >
        <Container className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <RevealOnScroll className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Ways to support learners
            </p>
            <h2 className="text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl">
              Support can help a learner stay in school.
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={120} className="space-y-7">
            <p className="max-w-2xl text-xl leading-9 text-background/76">
              Support can go directly toward school fees, study materials,
              counseling, or student sponsorship.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {program.waysToHelp.map((way) => (
                <div
                  key={way}
                  className="border-l-2 border-accent bg-background/8 px-4 py-3 text-sm font-medium text-background/82"
                >
                  {way}
                </div>
              ))}
            </div>
            <Button asChild size="lg" variant="brand" className="h-11 px-5">
              <ScrollResetLink href="/donation">
                Send Support Interest
                <ArrowRightIcon className="size-4" />
              </ScrollResetLink>
            </Button>
          </RevealOnScroll>
        </Container>
      </section>
    </main>
  );
}
