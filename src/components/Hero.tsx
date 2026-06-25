"use client";

import { useRef } from "react";
import { BANNER } from "@/lib/content";
import { asset } from "@/lib/base";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Entrance — plays once the intro cover lifts.
      const split = SplitText.create(q(".hero-fcc"), { type: "chars", mask: "chars" });
      gsap.set([q(".hero-label"), q(".hero-word"), q(".hero-tag"), q(".hero-card")], {
        autoAlpha: 0,
        y: 28,
      });
      gsap.set(split.chars, { yPercent: 120 });

      const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      intro
        .to(q(".hero-label"), { autoAlpha: 1, y: 0, duration: 0.6 })
        .to(split.chars, { yPercent: 0, duration: 0.95, stagger: 0.07 }, "-=0.2")
        .to(q(".hero-word"), { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.55")
        .to(q(".hero-tag"), { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.5")
        .to(q(".hero-card"), { autoAlpha: 1, y: 0, duration: 0.6 }, "-=0.4");

      let played = false;
      const play = () => {
        if (played) return;
        played = true;
        intro.play();
      };
      window.addEventListener("intro:done", play);
      const fallback = window.setTimeout(play, 4500);

      // Scroll parallax — the giant FCC drifts up, the photo eases out of a zoom.
      gsap.to(q(".hero-fcc"), {
        yPercent: -16,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.fromTo(
        q(".hero-photo"),
        { scale: 1.18 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: q(".hero-photo-wrap"),
            start: "top bottom",
            end: "bottom center",
            scrub: true,
          },
        },
      );

      return () => {
        window.removeEventListener("intro:done", play);
        clearTimeout(fallback);
      };
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="top" className="relative overflow-hidden bg-ln-cream">
      <div className="mx-auto flex min-h-[700px] max-w-[1500px] flex-col justify-center px-4 pb-10 pt-28 md:min-h-[840px] md:px-8">
        <p className="hero-label font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-ln-muted md:text-xs">
          Boutique Career Agency — APAC / US / UK
        </p>
        <h1 className="hero-fcc mt-5 font-display text-[33vw] uppercase leading-[0.74] tracking-tight md:text-[230px] lg:text-[320px]">
          F<span className="text-ln-lime-2">C</span>C
        </h1>
        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <p className="hero-word font-display text-2xl uppercase leading-[0.92] tracking-tight md:text-4xl">
            Funshine Career
            <br />
            Consulting
          </p>
          <p className="hero-tag max-w-sm font-sans text-sm leading-relaxed text-ln-muted">
            汇聚全球一线金融、咨询、科技新贵导师，提供私人型职业咨询与策略指导，为你规划职场的永续发展路径。
          </p>
        </div>
      </div>

      <div className="hero-photo-wrap relative px-2 pb-2 md:px-3 md:pb-3">
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src={asset(BANNER.image)}
            alt="FCC team"
            className="hero-photo h-[42vw] max-h-[480px] min-h-[240px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ln-olive/40 to-transparent" />
          <div className="hero-card absolute bottom-4 left-4 max-w-[19rem] rounded-2xl bg-ln-lime px-5 py-4 md:bottom-6 md:left-6">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ln-olive/70">
              {BANNER.enLine1} · {BANNER.enLine2}
            </p>
            <p className="mt-1 font-display text-xl uppercase leading-tight tracking-tight text-ln-olive">
              {BANNER.zh}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
