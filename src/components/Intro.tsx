"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useGSAP(
    () => {
      const root = document.documentElement;
      const finish = () => {
        root.classList.remove("intro-lock");
        window.dispatchEvent(new Event("intro:done"));
        setHidden(true);
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }

      root.classList.add("intro-lock");
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish });
      tl.from(".intro-letter", { yPercent: 118, duration: 0.8, stagger: 0.09 })
        .from(".intro-sub", { autoAlpha: 0, y: 14, duration: 0.5 }, "-=0.3")
        .to(".intro-inner", { autoAlpha: 0, y: -12, duration: 0.4, delay: 0.5 })
        .to(ref.current, { yPercent: -100, duration: 1, ease: "power4.inOut" }, "-=0.05");
    },
    { scope: ref },
  );

  if (hidden) return null;

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ln-olive"
    >
      <div className="intro-inner text-center">
        <div className="flex justify-center overflow-hidden">
          {"FCC".split("").map((c, i) => (
            <span
              key={i}
              className={`intro-letter inline-block font-display text-[32vw] uppercase leading-[0.8] md:text-[200px] ${
                i === 1 ? "text-ln-lime" : "text-ln-cream"
              }`}
            >
              {c}
            </span>
          ))}
        </div>
        <p className="intro-sub mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.4em] text-ln-sage-gray">
          Funshine Career Consulting
        </p>
      </div>
    </div>
  );
}
