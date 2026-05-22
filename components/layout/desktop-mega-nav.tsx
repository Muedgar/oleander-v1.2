"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRightIcon, ChevronDownIcon } from "lucide-react";

import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { cn } from "@/lib/utils";
import { navigation, type NavChildItem, type NavItem } from "@/content/navigation";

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

export function DesktopMegaNav() {
  const pathname = usePathname();
  const [openItem, setOpenItem] = React.useState<{
    href: string;
    pathname: string;
  } | null>(null);

  function closeMenu() {
    setOpenItem(null);
  }

  return (
    <nav
      className="hidden items-center gap-1 lg:flex"
      aria-label="Primary"
      onMouseLeave={closeMenu}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      {navigation.main.map((item) => {
        const active = isGroupActive(item, pathname);
        const open = openItem?.href === item.href && openItem.pathname === pathname;

        return (
          <div
            className="relative"
            key={item.href}
            onFocus={() => setOpenItem({ href: item.href, pathname })}
            onMouseEnter={() => setOpenItem({ href: item.href, pathname })}
          >
            <ScrollResetLink
              href={item.href}
              aria-current={active ? "page" : undefined}
              aria-expanded={open}
              onClick={closeMenu}
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
              <ChevronDownIcon
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  open ? "rotate-180" : "",
                )}
                aria-hidden="true"
              />
            </ScrollResetLink>

            <div
              className={cn(
                "absolute left-1/2 top-full z-50 w-[min(92vw,34rem)] -translate-x-1/2 pt-3 transition duration-200 ease-out",
                open
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-1 opacity-0",
              )}
            >
              <div className="overflow-hidden rounded-lg border border-foreground/10 bg-background shadow-[0_24px_70px_rgba(35,41,54,0.18)]">
                <div className="border-b border-foreground/10 bg-muted/60 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {item.label}
                  </p>
                  <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div className="grid gap-1 p-3">
                  {item.children.map((child) => {
                    const soon = isComingSoon(child);

                    if (soon && hasMissingSectionTarget(child.href)) {
                      return (
                        <div
                          aria-disabled="true"
                          className="grid gap-1 rounded-md px-3 py-3 text-left opacity-72"
                          key={child.href}
                        >
                          <span className="flex items-center justify-between gap-4 text-sm font-semibold text-foreground">
                            {child.label}
                            <span className="shrink-0 rounded-sm border border-primary/20 bg-primary/10 px-2 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-primary">
                              Coming soon
                            </span>
                          </span>
                          <span className="max-w-md text-sm leading-6 text-muted-foreground">
                            {child.description}
                          </span>
                        </div>
                      );
                    }

                    return (
                      <ScrollResetLink
                        className="group/item grid gap-1 rounded-md px-3 py-3 text-left transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                        href={child.href}
                        key={child.href}
                        onClick={closeMenu}
                      >
                        <span className="flex items-center justify-between gap-4 text-sm font-semibold text-foreground">
                          {child.label}
                          {soon ? (
                            <span className="shrink-0 rounded-sm border border-primary/20 bg-primary/10 px-2 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-primary">
                              Coming soon
                            </span>
                          ) : (
                            <ArrowUpRightIcon className="size-3.5 shrink-0 text-primary opacity-0 transition-opacity group-hover/item:opacity-100 group-focus-visible/item:opacity-100" />
                          )}
                        </span>
                        <span className="max-w-md text-sm leading-6 text-muted-foreground">
                          {child.description}
                        </span>
                      </ScrollResetLink>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
