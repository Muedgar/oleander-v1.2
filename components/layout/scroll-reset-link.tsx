"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

function pathOnly(href: string) {
  const [withoutHash] = href.split("#");
  const [path] = withoutHash.split("?");

  if (!path || path === "/") return "/";

  return path.replace(/\/$/, "");
}

function isInternalPageHref(href: string) {
  return href.startsWith("/");
}

const scrollTopStorageKey = "oleander:scroll-top-path";

export function getScrollTopStorageKey() {
  return scrollTopStorageKey;
}

export function scrollToTopInstantly() {
  const root = document.documentElement;
  const body = document.body;
  const originalScrollBehavior = root.style.scrollBehavior;
  const originalBodyScrollBehavior = body.style.scrollBehavior;

  root.style.scrollBehavior = "auto";
  body.style.scrollBehavior = "auto";
  root.scrollTop = 0;
  body.scrollTop = 0;
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  window.requestAnimationFrame(() => {
    root.style.scrollBehavior = originalScrollBehavior;
    body.style.scrollBehavior = originalBodyScrollBehavior;
  });
}

type ScrollResetLinkProps = Omit<
  React.ComponentProps<typeof Link>,
  "href"
> & {
  href: string;
};

export function ScrollResetLink({
  href,
  onClick,
  target,
  ...props
}: ScrollResetLinkProps) {
  const pathname = usePathname();
  const router = useRouter();

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      (target && target !== "_self") ||
      !isInternalPageHref(href) ||
      href.includes("#")
    ) {
      return;
    }

    event.preventDefault();

    if (pathOnly(href) === pathOnly(pathname)) {
      window.history.replaceState(null, "", href);
      scrollToTopInstantly();
      return;
    }

    window.sessionStorage.setItem(scrollTopStorageKey, pathOnly(href));
    scrollToTopInstantly();
    router.push(href, { scroll: true });
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      scroll
      target={target}
      {...props}
    />
  );
}
