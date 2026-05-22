"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRightIcon, MenuIcon, PhoneIcon } from "lucide-react";

import { BrandMark } from "@/components/layout/brand-mark";
import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
import {
  navigation,
  type NavChildItem,
  type NavItem,
} from "@/content/navigation";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

function pathOnly(href: string) {
  const [path] = href.split("#");
  if (!path || path === "/") return "/";
  return path.replace(/\/$/, "");
}

function isComingSoon(item: NavChildItem) {
  return "comingSoon" in item && item.comingSoon;
}

function hasMissingSectionTarget(href: string) {
  return href.includes("#");
}

function isGroupActive(item: NavItem, pathname: string) {
  const currentPath = pathOnly(pathname);
  const groupPath = pathOnly(item.href);

  if (groupPath === "/") return currentPath === "/";

  return (
    currentPath === groupPath ||
    currentPath.startsWith(`${groupPath}/`) ||
    item.children.some((child) => {
      const childPath = pathOnly(child.href);

      if (childPath === "/") return currentPath === "/";

      return currentPath === childPath || currentPath.startsWith(`${childPath}/`);
    })
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const primaryPhone = site.contacts.phones[0];
  const activeGroup = navigation.main.find((item) =>
    isGroupActive(item, pathname),
  );

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon-lg"
          className="lg:hidden"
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
        <nav className="min-h-0 flex-1 overflow-y-auto px-4" aria-label="Mobile">
          <Accordion
            type="single"
            collapsible
            defaultValue={activeGroup?.href}
            className="gap-1"
          >
            {navigation.main.map((item) => {
              const active = isGroupActive(item, pathname);

              return (
                <AccordionItem
                  key={item.href}
                  value={item.href}
                  className="border-b border-foreground/10"
                >
                  <AccordionTrigger
                    className={cn(
                      "rounded-md px-3 py-3 hover:no-underline",
                      active ? "text-primary" : "text-foreground",
                    )}
                  >
                    <span className="flex flex-col gap-1 pr-3">
                      <span className="text-base font-semibold">
                        {item.label}
                      </span>
                      <span className="text-xs font-normal leading-5 text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-1 px-1 pb-3 [&_a]:no-underline">
                    <SheetClose asChild>
                      <ScrollResetLink
                        href={item.href}
                        className="flex items-center justify-between gap-3 rounded-md bg-muted/70 px-3 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                      >
                        {item.label} overview
                        <ArrowUpRightIcon className="size-3.5 text-primary" />
                      </ScrollResetLink>
                    </SheetClose>

                    {item.children.map((child) => {
                      const soon = isComingSoon(child);

                      if (soon && hasMissingSectionTarget(child.href)) {
                        return (
                          <div
                            key={child.href}
                            aria-disabled="true"
                            className="rounded-md px-3 py-3 opacity-72"
                          >
                            <span className="flex items-start justify-between gap-3 text-sm font-semibold text-foreground">
                              {child.label}
                              <span className="shrink-0 rounded-sm border border-primary/20 bg-primary/10 px-2 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-primary">
                                Soon
                              </span>
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                              {child.description}
                            </span>
                          </div>
                        );
                      }

                      return (
                        <SheetClose asChild key={child.href}>
                          <ScrollResetLink
                            href={child.href}
                            className="block rounded-md px-3 py-3 text-sm transition-colors hover:bg-muted"
                          >
                            <span className="flex items-start justify-between gap-3 font-semibold text-foreground">
                              {child.label}
                              {soon ? (
                                <span className="shrink-0 rounded-sm border border-primary/20 bg-primary/10 px-2 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-primary">
                                  Soon
                                </span>
                              ) : null}
                            </span>
                            <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                              {child.description}
                            </span>
                          </ScrollResetLink>
                        </SheetClose>
                      );
                    })}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </nav>
        <div className="border-t p-4">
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
