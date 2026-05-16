"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  DownloadIcon,
  MapPinIcon,
} from "lucide-react";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { currentEvents } from "@/content/current-events";
import { home } from "@/content/home";

export function FeaturedEventsHero() {
  const featuredEvents = currentEvents.filter((event) => event.featured);
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (!carouselApi || featuredEvents.length <= 1) return;

    const intervalId = window.setInterval(() => {
      carouselApi.scrollNext();
    }, 7000);

    return () => window.clearInterval(intervalId);
  }, [carouselApi, featuredEvents.length]);

  return (
    <section className="relative isolate overflow-hidden bg-background text-foreground">
      <Carousel
        opts={{ align: "start", loop: true }}
        setApi={setCarouselApi}
        className="min-h-[calc(100svh-5rem)]"
      >
        <CarouselContent className="ml-0">
          {featuredEvents.map((event, index) => (
            <CarouselItem key={event.title} className="pl-0">
              <div className="mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-7xl items-center gap-8 px-6 py-10 md:grid-cols-[1.05fr_0.95fr] md:px-10 md:py-16 lg:gap-14">
                <div className="order-2 md:order-2">
                  <div className="relative mx-auto flex aspect-[4/3] max-h-[68svh] w-full items-center justify-center overflow-hidden border bg-white shadow-sm md:aspect-[5/4]">
                    <Image
                      src={event.image.src}
                      alt={event.image.alt}
                      fill
                      priority={index === 0}
                      sizes="(min-width: 768px) 52vw, 100vw"
                      className="object-contain"
                    />
                  </div>
                </div>

                <div className="order-1 pb-16 md:order-1 md:pb-0">
                  <div className="max-w-xl space-y-6">
                    <div className="space-y-3">
                      <p className="text-sm font-semibold uppercase text-primary">
                        {home.hero.eyebrow}
                      </p>
                      <p className="text-sm font-medium text-muted-foreground">
                        {event.category}
                      </p>
                      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
                        {event.title}
                      </h1>
                      <p className="text-base leading-7 text-muted-foreground md:text-lg">
                        {event.summary ?? home.hero.body}
                      </p>
                    </div>

                    <div className="grid gap-3 border-y py-5 text-sm text-muted-foreground sm:grid-cols-3">
                      {event.displayDate ? (
                        <span className="inline-flex items-center gap-2">
                          <CalendarDaysIcon className="size-4 shrink-0 text-primary" />
                          {event.displayDate}
                        </span>
                      ) : null}
                      {event.time ? (
                        <span className="inline-flex items-center gap-2">
                          <CalendarDaysIcon className="size-4 shrink-0 text-primary" />
                          {event.time}
                        </span>
                      ) : null}
                      {event.location ? (
                        <span className="inline-flex items-center gap-2">
                          <MapPinIcon className="size-4 shrink-0 text-primary" />
                          {event.location}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button asChild size="lg">
                        <a href={event.image.src} download>
                          <DownloadIcon className="size-4" />
                          Download Invite
                        </a>
                      </Button>
                      <Button asChild size="lg" variant="outline">
                        <Link href="/student-life">
                          View Events
                          <ArrowRightIcon className="size-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute bottom-6 right-6 z-10 flex gap-3 md:bottom-10 md:right-10">
          <CarouselPrevious className="static translate-0 border-border bg-background/90 shadow-sm hover:bg-muted" />
          <CarouselNext className="static translate-0 border-border bg-background/90 shadow-sm hover:bg-muted" />
        </div>
      </Carousel>
    </section>
  );
}
