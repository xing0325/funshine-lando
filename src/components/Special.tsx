import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { SPECIAL } from "@/lib/content";
import { asset } from "@/lib/base";

export function Special() {
  return (
    <section id="special" className="bg-ln-olive py-20 text-ln-cream md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading zh="独到之处" en="Special" dark />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-3xl uppercase tracking-tight md:text-4xl">
              {SPECIAL.spiritTitle}
            </h3>
            <p className="mt-5 font-sans text-sm leading-loose text-ln-cream/85">
              {SPECIAL.spiritZh}
            </p>
            <p className="mt-3 font-sans text-xs leading-relaxed text-ln-sage-gray">
              {SPECIAL.spiritEn}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={asset("/images/special3.png")}
              alt=""
              className="w-full rounded-3xl object-cover"
            />
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-ln-sage-gray">
            {SPECIAL.sectorsIntro}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
            {SPECIAL.sectors.map((s) => (
              <div key={s.title} className="group overflow-hidden rounded-3xl">
                <div className="relative aspect-[3/4]">
                  <img
                    src={asset(s.image)}
                    alt={s.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ln-olive via-ln-olive/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-xl uppercase tracking-tight">{s.title}</p>
                    <p className="font-sans text-xs text-ln-cream/70">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
