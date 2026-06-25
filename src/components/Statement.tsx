import { SPECIAL } from "@/lib/content";

export function Statement() {
  return (
    <section className="bg-ln-olive text-ln-cream">
      <div className="mx-auto max-w-5xl px-6 py-24 text-center md:py-40">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-ln-lime md:text-sm">
          Boutique Career Agency
        </p>
        <h2 className="mt-8 font-display text-3xl uppercase leading-[1.05] tracking-tight text-balance sm:text-4xl md:mt-12 md:text-5xl lg:text-6xl">
          我们从<span className="text-ln-lime">金融、咨询</span>的看家本领出发，更全力押注
          <span className="text-ln-lime">驱动人类进步</span>的新赛道。
        </h2>
        <p className="mx-auto mt-8 max-w-2xl font-sans text-sm leading-relaxed text-ln-sage-gray md:mt-10 md:text-base">
          {SPECIAL.en1} {SPECIAL.en2}
        </p>
      </div>
    </section>
  );
}
