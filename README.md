# funshine-lando

**FCC (FunShine Career Consulting) content, restyled in the visual language of [landonorris.com](https://www.landonorris.com/).** A bold editorial re-skin — same real content, completely different design system.

🔗 **Live:** https://xing0325.github.io/funshine-lando/

> Third take on the FCC site. See also [`funshine-clone`](https://github.com/xing0325/funshine-clone) (byte-exact mirror of the original) and [`funshine-next`](https://github.com/xing0325/funshine-next) (clean Next.js rebuild in the original red/dark brand).

## The Lando design language (applied to FCC)

- **Palette** — cream `#f4f4ed`, deep olive `#282c20`, electric lime `#d2ff00` (real `getComputedStyle` values from landonorris.com). Light cream and dark olive sections alternate down the page.
- **Type** — **Brier Bold** (condensed display) for huge UPPERCASE headings; **Mona Sans** (variable) for body and the wide-tracked micro-labels. Because Brier carries no CJK glyphs, each section leads with its **big English display word** and keeps the Chinese as a spaced micro-label — which is exactly Lando's editorial rhythm.
- **Motion** — Lenis smooth scroll, a full-bleed lime marquee ticker, scroll-reveal fade-ups.
- **Components** — lime pill CTAs, square bordered icon buttons, a nav that flips cream/olive to match the section behind it, bordered editorial cards, a giant `FCC` wordmark footer.

## Stack

Next.js 16 (static export) · Tailwind v4 · Lenis · self-hosted Mona Sans + Brier fonts. `output: "export"` + `basePath: "/funshine-lando"`; pushing to `master` auto-deploys `out/` to GitHub Pages via `.github/workflows/deploy.yml`.

```
src/components/   Nav · Hero · Marquee · Statement · Tutor · Cases · About ·
                  Special · Team · Service · Strategy · Product · Faq · Contact
src/lib/          content.ts (real FCC copy) · base.ts · utils.ts
public/fonts/     Mona Sans + Brier (woff2)
public/images/    97 assets from the original FCC site
```

## Develop

```bash
npm install
npm run dev      # http://localhost:3000/funshine-lando
npm run build    # static export to ./out
```

## Notes

Content and brand assets belong to FunShine Career Consulting. The design language is inspired by Lando Norris's official site; fonts (Mona Sans, Brier) ship with the original. For learning / restyle exploration.
