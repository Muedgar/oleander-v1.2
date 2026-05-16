"use client";

import { MenuIcon, PhoneIcon } from "lucide-react";

import { ActiveNavLink } from "@/components/layout/active-nav-link";
import { BrandMark } from "@/components/layout/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";

export function MobileNav() {
  const primaryPhone = site.contacts.phones[0];

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon-lg"
          className="md:hidden"
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[min(88vw,380px)]">
        <SheetHeader>
          <BrandMark />
          <SheetTitle className="sr-only">Site navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Navigate Oleander Nursery and Primary School pages.
          </SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
          {navigation.primary.map((item) => (
            <SheetClose asChild key={item.href}>
              <ActiveNavLink
                href={item.href}
                className="rounded-md px-3 py-3 text-base font-medium transition-colors"
                activeClassName="bg-primary text-primary-foreground shadow-sm"
                inactiveClassName="text-foreground hover:bg-muted"
              >
                {item.label}
              </ActiveNavLink>
            </SheetClose>
          ))}
        </nav>
        <div className="mt-auto border-t p-4">
          <Button asChild className="w-full">
            <a href={`tel:${primaryPhone}`}>
              <PhoneIcon />
              Call {primaryPhone}
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
