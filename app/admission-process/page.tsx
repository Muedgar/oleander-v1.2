import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ClipboardCheckIcon } from "lucide-react";

import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { admissionsPage } from "@/content/admissions";
import { site } from "@/content/site";
import { EmailPayloadForm } from "@/modules/forms/email-payload-form";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: admissionsPage.title,
  description:
    "Learn how to apply to Oleander Nursery and Primary School in Kigali, including student details, parent contacts, health notes, and supporting documents.",
  path: "/admission-process/",
  keywords: ["Oleander admission", "school admission Kigali", "primary school application Rwanda"],
});

export default function AdmissionProcessPage() {
  const phoneHref = `tel:${site.contacts.phones[0].replace(/\s/g, "")}`;

  return (
    <PageShell
      eyebrow={admissionsPage.eyebrow}
      title={admissionsPage.title}
      description={admissionsPage.intro}
    >
      <section className="grid gap-4 md:grid-cols-2">
        {admissionsPage.steps.map((step, index) => (
          <div key={step.title} className="border bg-card p-6 shadow-sm">
            <div className="mb-5 flex size-11 items-center justify-center bg-primary text-lg font-semibold text-primary-foreground">
              {index + 1}
            </div>
            <h2 className="text-xl font-semibold">{step.title}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{step.body}</p>
          </div>
        ))}
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-2xl font-semibold">What to prepare</h2>
          <p className="mt-3 leading-7 text-muted-foreground">
            Share these details with the school so the admissions team can
            review your inquiry and follow up with the next steps.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link href={phoneHref}>
                Call Admissions
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/programs">View Programs</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {admissionsPage.requirements.map((requirement) => (
            <div
              key={requirement}
              className="flex items-center gap-3 bg-muted px-4 py-3"
            >
              <ClipboardCheckIcon className="size-5 shrink-0 text-primary" />
              <span className="text-sm font-medium">{requirement}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12">
        <EmailPayloadForm
          title="Send admission information"
          description="Complete the details below and the site will prepare an email message addressed to the school."
          subject={admissionsPage.form.subject}
          submitLabel={admissionsPage.form.submitLabel}
          fields={admissionsPage.form.fields}
          introLines={[
            "I would like to start an admission inquiry with the following information:",
          ]}
        />
      </div>
    </PageShell>
  );
}
