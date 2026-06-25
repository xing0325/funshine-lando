import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { FEATURED_MENTORS, MENTORS, TUTOR_LOGOS } from "@/lib/content";
import { asset } from "@/lib/base";

export function Tutor() {
  return (
    <section id="tutor" className="bg-ln-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading zh="导师展示" en="Tutor" />
        <p className="mt-6 max-w-xl font-sans text-base text-ln-muted">
          我们的导师团队均来自行业一线的高管。
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {FEATURED_MENTORS.map((m) => (
            <Reveal key={m.name}>
              <div className="flex items-center gap-5 rounded-3xl bg-ln-sage p-6">
                {m.photo ? (
                  <img
                    src={asset(m.photo)}
                    alt={m.name ?? ""}
                    className="h-24 w-24 shrink-0 rounded-2xl object-cover"
                  />
                ) : null}
                <div>
                  <p className="font-display text-2xl uppercase tracking-tight">{m.name}</p>
                  <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ln-muted">
                    {m.role}
                  </p>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ln-olive/80">
                    {m.org}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MENTORS.map((m, i) => (
            <Reveal key={`${m.letter}-${i}`} delay={(i % 3) * 70}>
              <div className="flex h-full flex-col rounded-3xl border border-ln-olive/15 p-6 transition-colors hover:border-ln-olive/40">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ln-lime font-display text-xl text-ln-olive">
                    {m.letter}
                  </span>
                  <p className="font-sans text-sm font-semibold leading-snug">{m.role}</p>
                </div>
                <p className="mt-4 line-clamp-4 font-sans text-sm leading-relaxed text-ln-muted">
                  {m.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="grid grid-cols-4 gap-3 rounded-3xl bg-ln-sage p-5 sm:grid-cols-6 md:grid-cols-9">
            {TUTOR_LOGOS.map((src) => (
              <div
                key={src}
                className="flex aspect-square items-center justify-center rounded-xl bg-ln-cream p-2"
              >
                <img src={asset(src)} alt="" className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
