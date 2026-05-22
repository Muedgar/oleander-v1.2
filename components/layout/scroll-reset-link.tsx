"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function pathOnly(href: string) {
  const [withoutHash] = href.split("#");
  const [path] = withoutHash.split("?");

  if (!path || path === "/") return "/";

  return path.replace(/\/$/, "");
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
      href.includes("#")
    ) {
      return;
    }

    if (pathOnly(href) === pathOnly(pathname)) {
      event.preventDefault();
      window.history.replaceState(null, "", href);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <Link href={href} onClick={handleClick} target={target} {...props} />
  );
}
