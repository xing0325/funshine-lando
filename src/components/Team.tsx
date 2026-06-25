import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { TEAM } from "@/lib/content";
import { asset } from "@/lib/base";

export function Team() {
  return (
    <section id="team" className="bg-ln-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading zh="团队介绍" en="Team" />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {TEAM.founders.map((f) => (
            <Reveal key={f.name}>
              <div className="flex items-center gap-5 rounded-3xl bg-ln-sage p-6">
                <img
                  src={asset(f.photo)}
                  alt={f.name}
                  className="h-28 w-28 shrink-0 rounded-2xl object-cover"
                />
                <div>
                  {f.quote.map((q) => (
                    <p key={q} className="font-sans text-sm leading-relaxed text-ln-olive/85">
                      {q}
                    </p>
                  ))}
                  <p className="mt-3 font-display text-2xl uppercase tracking-tight">{f.name}</p>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ln-muted">
                    {f.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {TEAM.members.map((src) => (
              <img
                key={src}
                src={asset(src)}
                alt=""
                className="aspect-[3/4] w-full rounded-3xl object-cover"
              />
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TEAM.departments.map((d) => (
              <div
                key={d.zh}
                className="rounded-2xl border border-ln-olive/15 px-4 py-5 text-center"
              >
                <p className="font-sans font-semibold text-ln-olive">{d.zh}</p>
                <p className="mt-1 font-sans text-[11px] uppercase tracking-wide text-ln-muted">
                  {d.en}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
