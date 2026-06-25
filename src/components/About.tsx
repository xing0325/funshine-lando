import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ABOUT } from "@/lib/content";
import { asset } from "@/lib/base";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <section id="about" className="bg-ln-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading zh="关于我们" en="About" />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              {ABOUT.images.map((src, i) => (
                <img
                  key={src}
                  src={asset(src)}
                  alt=""
                  className={cn(
                    "w-full rounded-3xl object-cover",
                    i === 1 || i === 2 ? "aspect-square" : "aspect-[4/3]",
                  )}
                />
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="font-sans text-lg leading-relaxed text-ln-olive md:text-xl">
              {ABOUT.zh}
            </p>
            <p className="mt-5 font-sans text-sm leading-relaxed text-ln-muted">{ABOUT.en}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
