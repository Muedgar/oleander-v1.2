import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";

import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";
import { home } from "@/content/home";

export function FeaturedEventsHero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-end overflow-hidden bg-foreground text-background">
      <Image
        src={home.hero.image.src}
        alt={home.hero.image.alt}
        fill
        priority
        sizes="100vw"
        data-gsap-hero-image
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.18_0.02_145_/_0.88),oklch(0.18_0.02_145_/_0.52)_46%,oklch(0.18_0.02_145_/_0.12))]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-foreground/80 to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-7xl items-end px-6 pb-12 pt-24 md:px-10 md:pb-16 lg:pb-20">
        <div data-gsap-hero-copy className="max-w-4xl space-y-7">
          <p className="max-w-max border-l-2 border-accent bg-background/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-background/85 backdrop-blur">
            {home.hero.eyebrow}
          </p>
          <div className="space-y-5">
            <h1 className="max-w-5xl text-6xl font-semibold leading-[0.92] md:text-8xl lg:text-[8.5rem]">
              {home.hero.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-background/82 md:text-2xl md:leading-9">
              {home.hero.body}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              asChild
              size="lg"
              className="h-11 bg-background px-5 text-foreground hover:bg-background/86"
            >
              <ScrollResetLink href="/admission-process">
                {home.hero.primaryCta}
                <ArrowRightIcon className="size-4" />
              </ScrollResetLink>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-background/45 bg-background/10 px-5 text-background hover:bg-background hover:text-foreground"
            >
              <ScrollResetLink href="/student-life">
                {home.hero.secondaryCta}
              </ScrollResetLink>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
