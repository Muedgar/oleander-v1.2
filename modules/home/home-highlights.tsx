import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenCheckIcon,
  GraduationCapIcon,
  HandHeartIcon,
  UsersRoundIcon,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { currentEvents } from "@/content/current-events";
import { home } from "@/content/home";
import { site } from "@/content/site";

const highlightIcons = [
  HandHeartIcon,
  BookOpenCheckIcon,
  UsersRoundIcon,
  GraduationCapIcon,
];

export function HomeHighlights() {
  const phoneHref = `tel:${site.contacts.phones[0].replace(/\s/g, "")}`;

  return (
    <>
      <section className="bg-muted py-16 md:py-24">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-semibold uppercase text-primary">
              Why families choose ONPS
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Learning rooted in care, discipline, and opportunity.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {home.highlights.map((item, index) => {
              const Icon = highlightIcons[index];

              return (
                <Card key={item.title} className="rounded-lg border-0 shadow-sm">
                  <CardContent className="space-y-4 p-6">
                    <span className="flex size-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase text-primary">
              Events preview
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Current events at Oleander.
            </h2>
            <p className="text-muted-foreground">
              See recent study tours, talent activities, ceremonies, and
              celebrations from the school community.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {currentEvents.map((event) => (
              <Link
                key={event.title}
                href="/student-life"
                className="group border-l-2 border-primary bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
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
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-foreground py-16 text-background md:py-20">
        <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight">
              {home.callout.title}
            </h2>
            <p className="text-background/75">{home.callout.body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/admission-process">
                Admission Process
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-background/35 bg-transparent text-background hover:bg-background hover:text-foreground"
            >
              <Link href={phoneHref}>Call {site.shortName}</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
