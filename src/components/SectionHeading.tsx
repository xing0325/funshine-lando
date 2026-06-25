import { cn } from "@/lib/utils";

export function SectionHeading({
  zh,
  en,
  dark = false,
  className,
}: {
  zh: string;
  en: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <p
        className={cn(
          "font-sans text-[11px] font-semibold uppercase tracking-[0.28em] md:text-xs",
          dark ? "text-ln-lime" : "text-ln-muted",
        )}
      >
        {zh}
      </p>
      <h2
        className={cn(
          "mt-3 font-display text-5xl uppercase leading-[0.82] tracking-tight md:text-7xl",
          dark ? "text-ln-cream" : "text-ln-olive",
        )}
      >
        {en}
      </h2>
    </div>
  );
}
