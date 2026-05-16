import { Container } from "@/components/layout/container";
import { home } from "@/content/home";
import { site } from "@/content/site";

export function SchoolSnapshot() {
  return (
    <section className="bg-background py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-semibold uppercase text-primary">
            {home.intro.eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            {home.intro.title}
          </h2>
          <p className="text-base leading-8 text-muted-foreground md:text-lg">
            {home.intro.body}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {home.stats.map((stat) => (
            <div
              key={stat.label}
              className="border-l-2 border-primary bg-card px-5 py-5 shadow-sm"
            >
              <p className="text-3xl font-semibold text-foreground">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="mt-12">
        <div className="border-y py-6 text-sm font-medium text-muted-foreground md:flex md:items-center md:justify-between">
          <span>{site.tagline}</span>
          <span>{site.location.label}</span>
        </div>
      </Container>
    </section>
  );
}
