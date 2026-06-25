import { SPECIAL } from "@/lib/content";

export function Marquee() {
  const unit = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {SPECIAL.marquee.map((w, i) => (
        <span key={i} className="flex items-center gap-8">
          <span className="font-display text-3xl uppercase tracking-tight md:text-5xl">
            {w}
          </span>
          <span className="text-2xl text-ln-olive/40 md:text-3xl" aria-hidden>
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <section className="overflow-hidden border-y border-ln-olive/10 bg-ln-lime py-4 text-ln-olive">
      <div className="flex w-max animate-marquee items-center">
        {unit}
        {unit}
      </div>
    </section>
  );
}
