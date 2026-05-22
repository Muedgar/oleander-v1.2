import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { BrandMark } from "@/components/layout/brand-mark";
import { Container } from "@/components/layout/container";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-[#232936] text-white">
      <Container className="grid gap-10 py-12 lg:grid-cols-[1.15fr_1.65fr_1fr]">
        <div className="space-y-4 lg:max-w-sm">
          <BrandMark className="text-white [&_span_span:first-child]:text-white [&_span_span:last-child]:text-white/70" />
          <p className="max-w-sm text-sm leading-6 text-white/70">
            {site.description}
          </p>
          <p className="max-w-sm text-sm leading-6 text-white/60">
            A warm school community in Kigali shaped by curiosity, confidence,
            care, and practical support for children.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="grid gap-8 sm:grid-cols-3 lg:gap-6"
        >
          {navigation.footer.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold text-white">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map((item) => (
                  <li key={`${column.title}-${item.label}`}>
                    <ScrollResetLink
                      href={item.href}
                      className="text-white/68 transition-colors hover:text-white"
                    >
                      {item.label}
                    </ScrollResetLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="space-y-7">
          <div>
            <h2 className="text-sm font-semibold text-white">Get in touch</h2>
            <address className="mt-4 space-y-3 text-sm not-italic text-white/70">
              <p className="flex gap-2">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{site.location.label}</span>
              </p>
              {site.contacts.emails.map((email) => (
                <p className="flex gap-2" key={email}>
                  <MailIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                  <a className="hover:text-white" href={`mailto:${email}`}>
                    {email}
                  </a>
                </p>
              ))}
              {site.contacts.phones.map((phone) => (
                <p className="flex gap-2" key={phone}>
                  <PhoneIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                  <a className="hover:text-white" href={`tel:${phone}`}>
                    {phone}
                  </a>
                </p>
              ))}
            </address>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Opening hours</h2>
            <dl className="mt-4 space-y-2 text-sm">
              {site.openingHours.map((item) => (
                <div className="flex justify-between gap-4" key={item.day}>
                  <dt className="text-white/60">{item.day}</dt>
                  <dd className="text-white/80">{item.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-sm text-white/60">
          Copyright © {site.name} {year}. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
