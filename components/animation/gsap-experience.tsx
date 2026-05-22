"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type GsapExperienceProps = React.HTMLAttributes<HTMLDivElement>;

export function GsapExperience({
  children,
  className,
  ...props
}: GsapExperienceProps) {
  const scope = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      const heroImage = scope.current?.querySelector("[data-gsap-hero-image]");
      const heroCopy = scope.current?.querySelector("[data-gsap-hero-copy]");

      if (heroImage) {
        gsap.fromTo(
          heroImage,
          { scale: 1.08, yPercent: -1.5 },
          {
            scale: 1.16,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: heroImage,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (heroCopy) {
        gsap.from(Array.from(heroCopy.children), {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.15,
        });
      }

      scope.current
        ?.querySelectorAll<HTMLElement>(".motion-reveal")
        .forEach((element) => {
        gsap.fromTo(
          element,
          { y: 38, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
              once: true,
            },
          }
        );
      });

      scope.current
        ?.querySelectorAll<HTMLElement>("[data-gsap-parallax]")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
    },
    { scope }
  );

  return (
    <div ref={scope} className={cn("contents", className)} {...props}>
      {children}
    </div>
  );
}
