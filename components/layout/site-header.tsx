import { PhoneIcon } from "lucide-react";

import { BrandMark } from "@/components/layout/brand-mark";
import { Container } from "@/components/layout/container";
import { DesktopMegaNav } from "@/components/layout/desktop-mega-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function SiteHeader() {
  const primaryPhone = site.contacts.phones[0];

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/84 backdrop-blur-xl supports-[backdrop-filter]:bg-background/68">
      <Container className="flex h-20 items-center justify-between gap-6">
        <BrandMark />
        <DesktopMegaNav />
        <div className="hidden shrink-0 lg:block">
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
