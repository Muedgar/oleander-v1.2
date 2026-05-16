import * as React from "react";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";

type PageShellProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: PageShellProps) {
  return (
    <main className="flex-1">
      <Container className="py-16 md:py-24">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </main>
  );
}
