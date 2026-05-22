"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type RevealOnScrollProps = React.HTMLAttributes<HTMLDivElement> & {
  delay?: number;
};

export function RevealOnScroll({
  children,
  className,
  delay = 0,
  style,
  ...props
}: RevealOnScrollProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      element.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.visible = "true";
        observer.unobserve(entry.target);
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.18 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible="false"
      className={cn("motion-reveal", className)}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      {children}
    </div>
  );
}
