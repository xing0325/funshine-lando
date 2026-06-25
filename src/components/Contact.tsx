import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { OFFICES, CONTACT } from "@/lib/content";
import { asset } from "@/lib/base";

export function Contact() {
  return (
    <section id="touch" className="bg-ln-olive pt-20 text-ln-cream md:pt-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading zh="联系我们" en="Get in Touch" dark />

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {OFFICES.map((o) => (
            <Reveal key={o.en}>
              <div className="overflow-hidden rounded-3xl border border-ln-cream/12 bg-ln-surface">
                <img src={asset(o.image)} alt={o.en} className="h-52 w-full object-cover" />
                <div className="p-6">
                  <p className="font-display text-2xl uppercase tracking-tight">{o.en}</p>
                  <p className="mt-1 font-sans text-sm font-semibold text-ln-lime">{o.zh}</p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-ln-cream/80">{o.addrZh}</p>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-ln-sage-gray">{o.addrEn}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4">
          <div className="flex flex-wrap items-center justify-center gap-10 rounded-3xl border border-ln-cream/12 p-8">
            <div className="text-center">
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ln-sage-gray">
                关注 FCC 了解最新资讯
              </p>
              <div className="flex justify-center gap-4">
                {CONTACT.qr.map((q) => (
                  <img
                    key={q}
                    src={asset(q)}
                    alt="二维码"
                    className="h-24 w-24 rounded-xl bg-ln-cream object-contain p-1"
                  />
                ))}
              </div>
            </div>
            <div className="text-center">
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ln-sage-gray">
                专属客服 一对一咨询
              </p>
              <img
                src={asset(CONTACT.wechat)}
                alt="微信"
                className="mx-auto h-24 w-24 rounded-xl bg-ln-cream object-contain p-1"
              />
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="mt-16 border-t border-ln-cream/10">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
          <p className="font-display text-[20vw] uppercase leading-[0.78] tracking-tight md:text-[150px]">
            FCC
          </p>
          <div className="mt-8 flex flex-col gap-6 border-t border-ln-cream/10 pt-6 md:flex-row md:items-center md:justify-between">
            <nav className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-sm text-ln-sage-gray">
              <a href="#about" className="transition-colors hover:text-ln-lime">
                关于FCC
              </a>
              <a href="#product" className="transition-colors hover:text-ln-lime">
                产品详解
              </a>
              <a
                href={asset(CONTACT.brochure)}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-ln-lime"
              >
                品牌手册下载
              </a>
              <span>欢迎致电 {CONTACT.phone}</span>
            </nav>
            <p className="font-sans text-xs text-ln-sage-gray">
              {CONTACT.copyright} ｜ {CONTACT.icp} ｜ {CONTACT.police}
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
