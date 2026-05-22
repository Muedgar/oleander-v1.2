import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRightIcon, CalendarDaysIcon, MapPinIcon } from "lucide-react";

import { GsapExperience } from "@/components/animation/gsap-experience";
import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { Container } from "@/components/layout/container";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";
import { currentEvents } from "@/content/current-events";
import { studentLifePage } from "@/content/student-life";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Student Life",
  description: studentLifePage.intro,
  path: "/student-life/",
  keywords: [
    "Oleander student life",
    "school activities Kigali",
    "school events Kigali",
    "nursery and primary school life",
  ],
});

export default function StudentLifePage() {
  return (
    <GsapExperience>
      <main className="flex-1">
        <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-foreground text-background">
        <Image
          src={studentLifePage.hero.image.src}
          alt={studentLifePage.hero.image.alt}
          fill
          priority
          sizes="100vw"
          data-gsap-hero-image
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.19_0.04_150_/_0.82),oklch(0.19_0.04_150_/_0.4)_48%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-foreground/75 to-transparent" />

        <Container className="relative flex min-h-[calc(100svh-5rem)] items-end pb-12 pt-24 md:pb-16 lg:pb-20">
          <div data-gsap-hero-copy className="max-w-5xl space-y-7">
            <p className="max-w-max border-l-2 border-accent bg-background/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-background/85 backdrop-blur">
              {studentLifePage.eyebrow}
            </p>
            <div className="space-y-5">
              <h1 className="max-w-5xl text-6xl font-semibold leading-[0.92] md:text-8xl lg:text-[8.5rem]">
                {studentLifePage.title}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-background/82 md:text-2xl md:leading-9">
                {studentLifePage.intro}
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="h-11 bg-background px-5 text-foreground hover:bg-background/86"
            >
              <ScrollResetLink href="/admission-process">
                Begin Admission
                <ArrowRightIcon className="size-4" />
              </ScrollResetLink>
            </Button>
          </div>
        </Container>
        </section>

        <section className="bg-background py-16 md:py-28">
        <Container>
          <RevealOnScroll className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
            <h2 className="max-w-5xl text-5xl font-semibold leading-[0.96] tracking-tight md:text-7xl lg:text-8xl">
              {studentLifePage.hero.line}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-2xl md:leading-10">
              {studentLifePage.gallery.body}
            </p>
          </RevealOnScroll>
        </Container>
        </section>

        <section
          id="a-day-at-oleander"
          className="scroll-mt-24 bg-muted/70 py-16 md:py-28"
        >
        <Container className="space-y-14">
          <RevealOnScroll className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {studentLifePage.gallery.eyebrow}
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              {studentLifePage.gallery.title}
            </h2>
          </RevealOnScroll>

          <div className="space-y-16">
            {studentLifePage.moments.map((moment, index) => (
              <RevealOnScroll key={moment.title} delay={index * 90}>
                <article className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end even:lg:grid-cols-[0.85fr_1.15fr]">
                  <div
                    className={[
                      "relative min-h-[58svh] overflow-hidden rounded-lg bg-foreground",
                      index % 2 === 1 ? "lg:order-2" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <Image
                      src={moment.image.src}
                      alt={moment.image.alt}
                      fill
                      sizes="(min-width: 1024px) 58vw, calc(100vw - 3rem)"
                      data-gsap-parallax
                      className="object-cover transition duration-[1200ms] ease-out hover:scale-[1.035]"
                    />
                  </div>
                  <div className="space-y-4 border-t border-foreground/12 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                      0{index + 1}
                    </p>
                    <h3 className="text-4xl font-semibold tracking-tight md:text-5xl">
                      {moment.title}
                    </h3>
                    <p className="max-w-xl text-lg leading-8 text-muted-foreground">
                      {moment.body}
                    </p>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
        </section>

        <section
          id="events"
          className="scroll-mt-24 bg-background py-16 md:py-28"
        >
        <Container className="space-y-10">
          <RevealOnScroll className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {studentLifePage.events.eyebrow}
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              {studentLifePage.events.title}
            </h2>
            <p className="text-lg leading-8 text-muted-foreground">
              {studentLifePage.events.body}
            </p>
          </RevealOnScroll>

          <div className="grid gap-4 md:grid-cols-2">
            {currentEvents.map((event, index) => (
              <RevealOnScroll key={event.title} delay={index * 75}>
                <article className="overflow-hidden rounded-lg bg-card ring-1 ring-foreground/8">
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
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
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
              </RevealOnScroll>
            ))}
          </div>
        </Container>
        </section>
      </main>
    </GsapExperience>
  );
}
