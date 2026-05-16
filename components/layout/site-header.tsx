import { PhoneIcon } from "lucide-react";

import { ActiveNavLink } from "@/components/layout/active-nav-link";
import { BrandMark } from "@/components/layout/brand-mark";
import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";

export function SiteHeader() {
  const primaryPhone = site.contacts.phones[0];

  return (
    <header className="sticky top-0 z-40 border-b bg-background/92 backdrop-blur supports-[backdrop-filter]:bg-background/78">
      <Container className="flex h-20 items-center justify-between gap-6">
        <BrandMark />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navigation.primary.map((item) => (
            <ActiveNavLink
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium transition-colors"
              activeClassName="bg-primary text-primary-foreground shadow-sm hover:bg-primary hover:text-primary-foreground"
              inactiveClassName="text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </ActiveNavLink>
          ))}
        </nav>
        <div className="hidden shrink-0 md:block">
          <Button asChild>
            <a href={`tel:${primaryPhone}`}>
              <PhoneIcon />
              Call us
            </a>
          </Button>
        </div>
        <MobileNav />
      </Container>
    </header>
  );
}
