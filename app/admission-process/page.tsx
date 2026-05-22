import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ClipboardCheckIcon } from "lucide-react";

import { RevealOnScroll } from "@/components/animation/reveal-on-scroll";
import { Container } from "@/components/layout/container";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";
import { admissionsPage } from "@/content/admissions";
import { site } from "@/content/site";
import { EmailPayloadForm } from "@/modules/forms/email-payload-form";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: admissionsPage.title,
  description: admissionsPage.intro,
  path: "/admission-process/",
  keywords: [
    "Oleander admissions",
    "nursery school admission Kigali",
    "primary school admission Kigali",
    "school application Masaka",
  ],
});

export default function AdmissionProcessPage() {
  const phoneHref = `tel:${site.contacts.phones[0].replace(/\s/g, "")}`;

  return (
    <main className="flex-1">
      <section className="bg-background py-20 md:py-32">
        <Container>
          <RevealOnScroll className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
            <div className="max-w-5xl space-y-7">
              <p className="max-w-max border-l-2 border-accent bg-muted px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {admissionsPage.eyebrow}
              </p>
              <h1 className="text-6xl font-semibold leading-[0.92] tracking-tight md:text-8xl lg:text-[8.5rem]">
                {admissionsPage.title}
              </h1>
            </div>
            <div className="space-y-6">
              <p className="text-lg leading-8 text-muted-foreground md:text-2xl md:leading-10">
                {admissionsPage.intro}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href={phoneHref}>
                    Call Admissions
                    <ArrowRightIcon className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <ScrollResetLink href="/student-life">
                    View Student Life
                  </ScrollResetLink>
                </Button>
              </div>
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-muted/70 py-16 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <RevealOnScroll className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {admissionsPage.journey.eyebrow}
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              {admissionsPage.journey.title}
            </h2>
            <p className="text-lg leading-8 text-muted-foreground">
              {admissionsPage.journey.body}
            </p>
          </RevealOnScroll>

          <div className="space-y-4">
            {admissionsPage.steps.map((step, index) => (
              <RevealOnScroll key={step.title} delay={index * 75}>
                <article className="grid gap-4 border-t border-foreground/12 py-6 sm:grid-cols-[5rem_1fr]">
                  <p className="text-3xl font-semibold text-primary">
                    0{index + 1}
                  </p>
                  <div>
                    <h3 className="text-2xl font-semibold">{step.title}</h3>
                    <p className="mt-3 leading-7 text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="prepare"
        className="scroll-mt-24 bg-background py-16 md:py-24"
      >
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <RevealOnScroll className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              What to prepare
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Helpful details before the school follows up.
            </h2>
            <p className="leading-8 text-muted-foreground">
              You do not need everything perfectly arranged before contacting
              the school. Start with what you have, and the team can guide the
              remaining steps.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={120} className="grid gap-3 sm:grid-cols-2">
            {admissionsPage.requirements.map((requirement) => (
              <div
                key={requirement}
                className="flex items-center gap-3 border-l-2 border-primary bg-muted px-4 py-3"
              >
                <ClipboardCheckIcon className="size-5 shrink-0 text-primary" />
                <span className="text-sm font-medium">{requirement}</span>
              </div>
            ))}
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-muted/70 py-16 md:py-24">
        <Container>
          <RevealOnScroll>
            <EmailPayloadForm
              title="Send admission information"
              description="Share the details below and the site will prepare an email message addressed to the school."
              subject={admissionsPage.form.subject}
              submitLabel={admissionsPage.form.submitLabel}
              fields={admissionsPage.form.fields}
              introLines={[
                "I would like to start an admission inquiry with the following information:",
              ]}
            />
          </RevealOnScroll>
        </Container>
      </section>
    </main>
  );
}
