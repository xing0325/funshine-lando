"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/content";
import { MenuIcon } from "@/components/icons";

export function Nav() {
  // Flip nav colour to match the section currently behind it (Lando does the same).
  const [onDark, setOnDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = document.elementFromPoint(18, 88);
      const block = el?.closest("section, footer");
      const bg = block ? getComputedStyle(block).backgroundColor : "";
      const m = bg.match(/(\d+),\s*(\d+),\s*(\d+)/);
      if (m) {
        const lum = (0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) / 255;
        setOnDark(lum < 0.5);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const light = onDark || open;
  const fg = light ? "text-ln-cream" : "text-ln-olive";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[120] transition-colors duration-300",
        fg,
        open && "bg-ln-olive",
      )}
    >
      <div className="relative flex items-center justify-between px-4 py-3 md:px-6">
        <a
          href="#top"
          className="font-display text-[19px] uppercase leading-[0.82] tracking-tight md:text-[23px]"
        >
          <span className="block">Funshine</span>
          <span className="block">Career</span>
        </a>

        <a
          href="#top"
          aria-label="FCC home"
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 font-display text-lg tracking-[0.12em] sm:block"
        >
          FCC
        </a>

        <div className="flex items-center gap-2">
          <a
            href="#touch"
            className="hidden items-center gap-2 rounded-full bg-ln-lime px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.04em] text-ln-olive transition-transform hover:scale-[1.03] sm:flex"
          >
            预约咨询 <span aria-hidden>→</span>
          </a>
          <button
            type="button"
            aria-label="菜单"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "flex h-[48px] w-[48px] items-center justify-center rounded-2xl border transition-colors",
              light
                ? "border-ln-cream/40 hover:bg-ln-cream/10"
                : "border-ln-olive/50 hover:bg-ln-olive/5",
            )}
          >
            <MenuIcon className="h-3 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="bg-ln-olive text-ln-cream">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 pb-6 md:px-6">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-ln-cream/10 py-4 font-display text-3xl uppercase tracking-tight transition-colors hover:text-ln-lime md:text-4xl"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
