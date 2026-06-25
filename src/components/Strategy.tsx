import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { STRATEGIES } from "@/lib/content";
import { asset } from "@/lib/base";

export function Strategy() {
  return (
    <section id="strategy" className="bg-ln-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading zh="核心策略" en="Core Strategy" />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STRATEGIES.map((s, i) => (
            <Reveal key={s.en} delay={(i % 4) * 70}>
              <div className="flex h-full flex-col items-start rounded-3xl border border-ln-olive/15 p-7 transition-colors hover:border-ln-olive/40">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ln-sage">
                  <img src={asset(s.image)} alt={s.en} className="h-9 w-9 object-contain" />
                </div>
                <p className="mt-5 font-display text-2xl uppercase tracking-tight">{s.zh}</p>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ln-muted">
                  {s.en}
                </p>
                <div className="mt-4 space-y-1 font-sans text-sm text-ln-olive/80">
                  <p>{s.line1}</p>
                  <p>{s.line2}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
