"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

import {
  getScrollTopStorageKey,
  scrollToTopInstantly,
} from "@/components/layout/scroll-reset-link";

function normalizePath(path: string) {
  if (path === "/") return "/";
  return path.replace(/\/$/, "");
}

export function RouteScrollRestorer() {
  const pathname = usePathname();

  React.useEffect(() => {
    const originalRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = originalRestoration;
    };
  }, []);

  React.useEffect(() => {
    const key = getScrollTopStorageKey();
    const pendingPath = window.sessionStorage.getItem(key);

    if (!pendingPath || pendingPath !== normalizePath(pathname)) {
      return;
    }

    window.sessionStorage.removeItem(key);
    window.requestAnimationFrame(() => {
      scrollToTopInstantly();
    });
  }, [pathname]);

  return null;
}
