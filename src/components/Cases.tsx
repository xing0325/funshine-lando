"use client";

import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { CASE_TABS } from "@/lib/content";
import { asset } from "@/lib/base";
import { cn } from "@/lib/utils";

export function Cases() {
  const [active, setActive] = useState(0);
  const tab = CASE_TABS[active];

  return (
    <section id="cases" className="bg-ln-olive py-20 text-ln-cream md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading zh="学员案例" en="Cases" dark />

        <div className="mt-10 flex flex-wrap gap-3">
          {CASE_TABS.map((t, i) => (
            <button
              key={t.label}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full border px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wide transition",
                active === i
                  ? "border-ln-lime bg-ln-lime text-ln-olive"
                  : "border-ln-cream/25 text-ln-cream/70 hover:border-ln-cream/60",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tab.items.map((c) => (
            <div
              key={`${c.company}-${c.name}`}
              className="rounded-3xl border border-ln-cream/12 bg-ln-surface p-6 transition-colors hover:border-ln-lime/50"
            >
              <p className="font-display text-2xl uppercase tracking-tight">{c.company}</p>
              <p className="mt-1 font-sans text-xs text-ln-sage-gray">{c.tag}</p>
              <div className="mt-8 flex items-center justify-between border-t border-ln-cream/10 pt-4">
                <span className="font-sans text-sm text-ln-cream/80">{c.name}</span>
                <span className="text-ln-lime" aria-hidden>
                  →
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-3 text-center font-sans text-ln-sage-gray">
          <img src={asset("/images/success.png")} alt="" className="h-6 w-6 object-contain" />
          我们已成功辅导上百位同学拿到理想的 Offer
        </div>
      </div>
    </section>
  );
}
