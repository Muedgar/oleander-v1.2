import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";
import type { ComingSoonPage as ComingSoonPageContent } from "@/content/coming-soon";

type ComingSoonPageProps = {
  page: ComingSoonPageContent;
};

export function ComingSoonPage({ page }: ComingSoonPageProps) {
  return (
    <main className="flex-1">
      <section className="bg-background py-20 md:py-32">
        <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="max-w-5xl space-y-7">
            <p className="max-w-max border-l-2 border-accent bg-muted px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {page.eyebrow}
            </p>
            <h1 className="text-6xl font-semibold leading-[0.92] tracking-tight md:text-8xl lg:text-[8.5rem]">
              {page.title}
            </h1>
          </div>
          <div className="space-y-6">
            <p className="text-lg leading-8 text-muted-foreground md:text-2xl md:leading-10">
              {page.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <ScrollResetLink href={page.parentHref}>
                  <ArrowLeftIcon className="size-4" />
                  View {page.parentLabel}
                </ScrollResetLink>
              </Button>
              <Button asChild size="lg" variant="outline">
                <ScrollResetLink href="/admission-process">
                  Contact Admissions
                  <ArrowRightIcon className="size-4" />
                </ScrollResetLink>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-muted/70 py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              More information
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Information for this section is being prepared.
            </h2>
            <p className="max-w-xl leading-8 text-muted-foreground">
              The school is preparing clearer details for this section. In the
              meantime, parents and guardians can contact the school directly
              for current information.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {page.preview.map((item) => (
              <div
                className="border-l-2 border-primary bg-background/72 px-4 py-4"
                key={item}
              >
                <p className="text-sm font-semibold text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
