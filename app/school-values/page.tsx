import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";
import { schoolValuesPage } from "@/content/school-values";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: schoolValuesPage.title,
  description: schoolValuesPage.intro,
  path: "/school-values/",
  keywords: ["school values", "Oleander values", "wisdom knowledge integrity"],
});

export default function SchoolValuesPage() {
  return (
    <PageShell
      eyebrow={schoolValuesPage.eyebrow}
      title={schoolValuesPage.title}
      description={schoolValuesPage.intro}
    >
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {schoolValuesPage.values.map((value) => (
          <article
            key={value.title}
            className="border-l-2 border-primary bg-card p-5 shadow-sm"
          >
            <h2 className="text-xl font-semibold">{value.title}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              {value.body}
            </p>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
