import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, HeartHandshakeIcon } from "lucide-react";

import { PageShell } from "@/components/layout/page-shell";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";
import { donationPage } from "@/content/donation";
import { site } from "@/content/site";
import { EmailPayloadForm } from "@/modules/forms/email-payload-form";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: donationPage.title,
  description: donationPage.intro,
  path: "/donation/",
  keywords: [
    "support Oleander students",
    "student sponsorship Kigali",
    "school fees support Kigali",
    "donate learning materials",
  ],
});

export default function DonationPage() {
  const emailHref = `mailto:${site.contacts.emails[0]}`;

  return (
    <PageShell
      eyebrow={donationPage.eyebrow}
      title={donationPage.title}
      description={donationPage.intro}
    >
      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-foreground p-6 text-background md:p-8">
          <HeartHandshakeIcon className="size-10 text-secondary" />
          <h2 className="mt-6 text-3xl font-semibold">Ways to support learners</h2>
          <div className="mt-6 space-y-3">
            {donationPage.waysToGive.map((way) => (
              <div key={way} className="bg-background/10 px-4 py-3 text-sm">
                {way}
              </div>
            ))}
          </div>
          <Button asChild variant="brand" className="mt-6">
            <Link href={emailHref}>
              Contact the school
              <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold">
              Sponsorship contact details
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Sponsors can share their contact information and the type of
              support they would like to provide for Oleander pupils.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {donationPage.sponsorFields.map((field) => (
              <div key={field} className="border bg-card px-4 py-4 shadow-sm">
                <p className="text-sm font-semibold">{field}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="outline">
            <ScrollResetLink href="/programs">
              Read about Nturi Wenyine
            </ScrollResetLink>
          </Button>
        </div>
      </section>

      <div className="mt-12">
        <EmailPayloadForm
          title="Send sponsor interest"
          description="Complete the sponsor details below and the site will prepare an email message addressed to the school."
          subject={donationPage.form.subject}
          submitLabel={donationPage.form.submitLabel}
          fields={donationPage.form.fields}
          confirmationMessage={donationPage.note}
          introLines={[
            "I would like to support Oleander students through the Nturi Wenyine program.",
            "Here is my sponsorship or donation interest:",
          ]}
        />
      </div>
    </PageShell>
  );
}
