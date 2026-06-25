"use client";

import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { FAQS } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-ln-cream py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <SectionHeading zh="常见问题" en="FQA" />

        <div className="mt-12 border-t border-ln-olive/15">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.zh} className="border-b border-ln-olive/15">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span>
                    <span className="block font-display text-xl uppercase tracking-tight md:text-2xl">
                      {f.zh}
                    </span>
                    <span className="mt-1 block font-sans text-xs text-ln-muted">{f.en}</span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 text-3xl font-light text-ln-olive transition-transform duration-300",
                      isOpen && "rotate-45",
                    )}
                  >
                    +
                  </span>
                </button>
                <div
                  className={cn(
                    "grid overflow-hidden transition-all duration-300",
                    isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="font-sans text-sm leading-relaxed text-ln-muted">{f.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
