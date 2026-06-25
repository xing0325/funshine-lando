import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { SERVICES } from "@/lib/content";

export function Service() {
  return (
    <section id="service" className="bg-ln-olive py-20 text-ln-cream md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading zh="辅导流程" en="Service" dark />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.phase} delay={(i % 3) * 70}>
              <div className="flex h-full flex-col rounded-3xl border border-ln-cream/12 bg-ln-surface p-7">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-5xl text-ln-lime">0{s.phase}</span>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ln-sage-gray">
                    Phase {s.phase}
                  </span>
                </div>
                <p className="mt-5 font-display text-xl uppercase tracking-tight">{s.en}</p>
                <p className="font-sans text-sm font-semibold text-ln-cream/80">{s.zh}</p>
                <p className="mt-3 font-sans text-sm leading-relaxed text-ln-sage-gray">
                  {s.descZh}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
