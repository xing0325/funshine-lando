import { BANNER } from "@/lib/content";
import { asset } from "@/lib/base";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ln-cream">
      <div className="mx-auto flex min-h-[700px] max-w-[1500px] flex-col justify-center px-4 pb-10 pt-28 md:min-h-[840px] md:px-8">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-ln-muted md:text-xs">
          Boutique Career Agency — APAC / US / UK
        </p>

        <h1 className="mt-5 font-display text-[33vw] uppercase leading-[0.74] tracking-tight md:text-[230px] lg:text-[320px]">
          F<span className="text-ln-lime-2">C</span>C
        </h1>

        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <p className="font-display text-2xl uppercase leading-[0.92] tracking-tight md:text-4xl">
            Funshine Career
            <br />
            Consulting
          </p>
          <p className="max-w-sm font-sans text-sm leading-relaxed text-ln-muted">
            汇聚全球一线金融、咨询、科技新贵导师，提供私人型职业咨询与策略指导，为你规划职场的永续发展路径。
          </p>
        </div>
      </div>

      {/* team photo band with a lime info card */}
      <div className="relative px-2 pb-2 md:px-3 md:pb-3">
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src={asset(BANNER.image)}
            alt="FCC team"
            className="h-[42vw] max-h-[480px] min-h-[240px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ln-olive/40 to-transparent" />
          <div className="absolute bottom-4 left-4 max-w-[19rem] rounded-2xl bg-ln-lime px-5 py-4 md:bottom-6 md:left-6">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ln-olive/70">
              {BANNER.enLine1} · {BANNER.enLine2}
            </p>
            <p className="mt-1 font-display text-xl uppercase leading-tight tracking-tight text-ln-olive">
              {BANNER.zh}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
