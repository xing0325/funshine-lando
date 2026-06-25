import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { PRODUCT } from "@/lib/content";
import { asset } from "@/lib/base";

export function Product() {
  return (
    <section id="product" className="bg-ln-olive py-20 text-ln-cream md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading zh="产品内容" en="Product" dark />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {PRODUCT.images.map((src) => (
            <Reveal key={src}>
              <img src={asset(src)} alt="" className="w-full rounded-3xl object-cover" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
