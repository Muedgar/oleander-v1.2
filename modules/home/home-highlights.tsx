import {
  ArrowRightIcon,
  BookOpenCheckIcon,
  HandHeartIcon,
  HeartHandshakeIcon,
  SproutIcon,
} from "lucide-react";

import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { Container } from "@/components/layout/container";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";
import { currentEvents } from "@/content/current-events";
import { home } from "@/content/home";
import { site } from "@/content/site";

const pillarIcons = [HandHeartIcon, BookOpenCheckIcon, SproutIcon];

export function HomeHighlights() {
  const phoneHref = `tel:${site.contacts.phones[0].replace(/\s/g, "")}`;

  return (
    <>
      <section className="bg-background py-16 md:py-28">
        <Container className="space-y-12">
          <RevealOnScroll className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase text-primary">
              {home.pillars.eyebrow}
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              {home.pillars.title}
            </h2>
          </RevealOnScroll>
          <div className="grid border-t border-foreground/12 md:grid-cols-3">
            {home.pillars.items.map((item, index) => {
              const Icon = pillarIcons[index];

              return (
                <RevealOnScroll
                  key={item.title}
                  delay={index * 110}
                  className="space-y-5 border-b border-foreground/12 py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
                >
                  <span className="flex size-12 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="text-base leading-7 text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-foreground py-16 text-background md:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <RevealOnScroll className="space-y-6">
            <span className="flex size-14 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <HeartHandshakeIcon className="size-6" />
            </span>
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase text-accent">
                {home.nturiWenyine.eyebrow}
              </p>
              <h2 className="max-w-2xl text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl">
                {home.nturiWenyine.title}
              </h2>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={120} className="space-y-8">
            <p className="max-w-2xl text-xl leading-9 text-background/78 md:text-2xl md:leading-10">
              {home.nturiWenyine.body}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {home.nturiWenyine.support.map((item) => (
                <div
                  key={item}
                  className="border-l-2 border-accent bg-background/8 px-4 py-3 text-sm font-medium text-background/82"
                >
                  {item}
                </div>
              ))}
            </div>
            <Button
              asChild
              size="lg"
              variant="brand"
              className="h-11 px-5"
            >
              <ScrollResetLink href="/donation">
                {home.nturiWenyine.cta}
                <ArrowRightIcon className="size-4" />
              </ScrollResetLink>
            </Button>
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-muted/70 py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <RevealOnScroll className="space-y-4">
            <p className="text-sm font-semibold uppercase text-primary">
              Community life
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Moments that bring the school together.
            </h2>
            <p className="text-muted-foreground">
              See recent study tours, talent activities, ceremonies, and
              celebrations from the school community.
            </p>
          </RevealOnScroll>

          <div className="grid gap-3 sm:grid-cols-2">
            {currentEvents.map((event, index) => (
              <RevealOnScroll key={event.title} delay={index * 75}>
                <ScrollResetLink
                  href="/student-life"
                  className="group block border-l-2 border-primary bg-card p-5 transition hover:-translate-y-0.5 hover:bg-background"
                >
                  <p className="text-xs font-semibold uppercase text-primary">
                    {event.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold group-hover:text-primary">
                    {event.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {[event.displayDate, event.time, event.location]
                      .filter(Boolean)
                      .join(" | ") || event.summary}
                  </p>
                </ScrollResetLink>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-foreground py-16 text-background md:py-20">
        <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <RevealOnScroll className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight">
              {home.callout.title}
            </h2>
            <p className="text-background/75">{home.callout.body}</p>
          </RevealOnScroll>
          <RevealOnScroll delay={120} className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <ScrollResetLink href="/admission-process">
                Admission Process
                <ArrowRightIcon className="size-4" />
              </ScrollResetLink>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-background/35 bg-transparent text-background hover:bg-background hover:text-foreground"
            >
              <a href={phoneHref}>Call {site.shortName}</a>
            </Button>
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}
