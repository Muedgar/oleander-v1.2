import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { Container } from "@/components/layout/container";
import { home } from "@/content/home";
import { site } from "@/content/site";

export function SchoolSnapshot() {
  return (
    <>
      <section className="bg-background py-20 md:py-32">
        <Container>
          <RevealOnScroll className="max-w-6xl space-y-8">
            <p className="text-sm font-semibold uppercase text-primary">
              {home.rhythm.eyebrow}
            </p>
            <h2 className="max-w-5xl text-5xl font-semibold leading-[0.96] tracking-tight md:text-7xl lg:text-8xl">
              {home.rhythm.title}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-2xl md:leading-10">
              {home.rhythm.body}
            </p>
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-muted/70 py-16 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
          <RevealOnScroll className="max-w-3xl space-y-6">
            <p className="text-sm font-semibold uppercase text-primary">
              {home.intro.eyebrow}
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              {home.intro.title}
            </h2>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-xl md:leading-9">
              {home.intro.body}
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={120} className="grid grid-cols-2 border-y border-foreground/12">
            {home.stats.map((stat) => (
              <div
                key={stat.label}
                className="border-foreground/12 py-6 odd:border-r even:pl-6 sm:px-6"
              >
                <p className="text-4xl font-semibold text-foreground">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </RevealOnScroll>
        </Container>

        <Container className="mt-14">
          <RevealOnScroll
            delay={120}
            className="border-t border-foreground/12 pt-6 text-sm font-medium text-muted-foreground md:flex md:items-center md:justify-between"
          >
            <span>{site.tagline}</span>
            <span>{site.location.label}</span>
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}
