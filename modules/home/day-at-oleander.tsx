import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";

import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { Container } from "@/components/layout/container";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";
import { home } from "@/content/home";

export function DayAtOleander() {
  return (
    <section className="bg-background py-10 md:py-16">
      <Container>
        <RevealOnScroll>
          <div className="relative isolate min-h-[78svh] overflow-hidden rounded-lg bg-foreground text-background">
            <Image
              src={home.dayAtOleander.image.src}
              alt={home.dayAtOleander.image.alt}
              fill
              sizes="(min-width: 1280px) 1184px, calc(100vw - 3rem)"
              data-gsap-parallax
              className="object-cover transition duration-[1400ms] ease-out hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.19_0.04_150_/_0.16),oklch(0.19_0.04_150_/_0.78))]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.19_0.04_150_/_0.72),transparent_62%)]" />

            <div className="relative flex min-h-[78svh] items-end px-6 py-8 md:px-10 md:py-12 lg:px-14 lg:py-14">
              <div className="max-w-3xl space-y-6">
                <p className="max-w-max border-l-2 border-accent bg-background/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-background/85 backdrop-blur">
                  {home.dayAtOleander.eyebrow}
                </p>
                <div className="space-y-5">
                  <h2 className="text-5xl font-semibold leading-[0.96] tracking-tight md:text-7xl lg:text-8xl">
                    {home.dayAtOleander.title}
                  </h2>
                  <p className="max-w-2xl text-lg leading-8 text-background/82 md:text-2xl md:leading-10">
                    {home.dayAtOleander.body}
                  </p>
                </div>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-11 border-background/45 bg-background/10 px-5 text-background hover:bg-background hover:text-foreground"
                >
                  <ScrollResetLink href="/student-life">
                    See Life at Oleander
                    <ArrowRightIcon className="size-4" />
                  </ScrollResetLink>
                </Button>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={120} className="py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
            <h2 className="max-w-5xl text-5xl font-semibold leading-[0.96] tracking-tight md:text-7xl lg:text-8xl">
              {home.dayAtOleander.statement.title}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-2xl md:leading-10">
              {home.dayAtOleander.statement.body}
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid gap-10 pb-10 md:grid-cols-3 md:gap-5 md:pb-16">
          {home.dayAtOleander.moments.map((moment, index) => (
            <RevealOnScroll
              key={moment.title}
              delay={index * 110}
              className="group"
            >
              <article className="space-y-5">
                <div
                  className={[
                    "relative overflow-hidden rounded-lg bg-foreground",
                    index === 1
                      ? "aspect-[4/5] md:mt-16"
                      : "aspect-[4/5] md:aspect-[3/4]",
                    index === 2 ? "md:mt-6" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <Image
                    src={moment.image.src}
                    alt={moment.image.alt}
                    fill
                    sizes="(min-width: 768px) 31vw, calc(100vw - 3rem)"
                    data-gsap-parallax
                    className="object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/44 via-transparent to-transparent" />
                </div>
                <div className="space-y-2 border-t border-foreground/12 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    0{index + 1}
                  </p>
                  <h3 className="text-2xl font-semibold">{moment.title}</h3>
                  <p className="text-base leading-7 text-muted-foreground">
                    {moment.body}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={120} className="pb-10 md:pb-16">
          <p className="max-w-4xl border-t border-foreground/12 pt-8 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {home.dayAtOleander.closingLine}
          </p>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
