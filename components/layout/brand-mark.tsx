import Image from "next/image";

import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  compact?: boolean;
  className?: string;
};

export function BrandMark({ compact = false, className }: BrandMarkProps) {
  return (
    <ScrollResetLink
      href="/"
      className={cn(
        "group inline-flex min-w-0 items-center gap-3 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      aria-label={`${site.name} home`}
    >
      <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-md border border-primary/20 bg-white shadow-sm">
        <Image
          src={site.logo.src}
          alt={site.logo.alt}
          width={56}
          height={56}
          priority
          className="size-full object-contain p-1"
        />
      </span>
      {!compact && (
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold leading-5 text-foreground">
            {site.name}
          </span>
          <span className="block truncate text-xs font-medium text-muted-foreground">
            {site.tagline}
          </span>
        </span>
      )}
    </ScrollResetLink>
  );
}
