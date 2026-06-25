"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

export function SectionHeading({
  zh,
  en,
  dark = false,
  className,
}: {
  zh: string;
  en: string;
  dark?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const root = ref.current;
      if (!root) return;
      const label = root.querySelector(".sh-label");
      const heading = root.querySelector<HTMLElement>(".sh-en");
      if (!heading) return;

      const split = SplitText.create(heading, { type: "chars", mask: "chars" });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 84%", once: true },
      });
      tl.from(label, { autoAlpha: 0, y: 14, duration: 0.5, ease: "power2.out" }).from(
        split.chars,
        { yPercent: 118, duration: 0.7, ease: "power3.out", stagger: 0.03 },
        "-=0.15",
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      <p
        className={cn(
          "sh-label font-sans text-[11px] font-semibold uppercase tracking-[0.28em] md:text-xs",
          dark ? "text-ln-lime" : "text-ln-muted",
        )}
      >
        {zh}
      </p>
      <h2
        className={cn(
          "sh-en mt-3 font-display text-5xl uppercase leading-[0.82] tracking-tight md:text-7xl",
          dark ? "text-ln-cream" : "text-ln-olive",
        )}
      >
        {en}
      </h2>
    </div>
  );
}
