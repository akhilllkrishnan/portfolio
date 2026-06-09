# Akhil Krishnan — Portfolio

A pixel-accurate, code-owned rebuild of [akhilkrishnan.me](https://akhilkrishnan.me) (originally built in Framer), now in **React + Vite + TypeScript + Tailwind CSS v4** with **Motion** for animation.

Every color, font, type size, and layout measurement was extracted 1:1 from the live Framer site. All fonts (Google Sans Flex, Google Sans, Geist, Inter, Gochi Hand, JetBrains Mono) are **self-hosted** for exact rendering and offline reliability.

### Enhancements beyond the original

- **Dark mode** — a fully designed dark theme on light/dark design tokens, with a toggle (nav + ⌘K), system-preference default, and no flash on load.
- **Motion layer** — word-by-word hero reveal, parallax scribbles, scroll-progress bar, magnetic buttons, and card hover-zoom — all gated behind `prefers-reduced-motion`.
- **⌘K command palette** — fuzzy search + keyboard nav to jump anywhere, open links, copy email, or toggle theme.
- **Performance** — images are WebP and the cover GIF is an MP4 `<video>`; total image weight went from **6.7 MB → 1.2 MB**. Images lazy-load; fonts are self-hosted.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Project structure

```
src/
  data.ts             ← all content lives here (edit copy, links, images)
  index.css           ← design tokens (@theme), base styles, type styles
  components/
    Nav.tsx            ← floating top pill (desktop) + bottom bar & menu (mobile)
    Hero.tsx           ← headline (word-stagger), subtitle, parallax scribbles, plus-grid
    SelectedWorks.tsx  ← MessagePlus feature (MP4 cover) + Rescue / CloudProud
    FeaturedTools.tsx  ← Zephr, Design Token Toolkit, Decode File
    Logos.tsx          ← company logos with hover captions
    About.tsx          ← narrative + stats + portrait
    Testimonials.tsx   ← 3 testimonial cards
    Contact.tsx        ← mountain card + copy-to-clipboard email
    Footer.tsx         ← credits + social links
    Nav / ThemeToggle  ← light/dark toggle (sun/moon)
    CommandPalette.tsx ← ⌘K search + keyboard nav
    ScrollProgress.tsx ← top scroll-progress bar
    Magnetic.tsx       ← cursor-magnetic button wrapper
    Reveal.tsx         ← scroll-into-view fade/rise wrapper
    icons.tsx          ← inline SVG icons
public/
  img/                 ← WebP images + messageplus-cover.mp4
  fonts/               ← self-hosted .woff2 + fonts.css (@font-face)
  favicon.svg
```

## Editing content

All text, links, and image references are in **`src/data.ts`** — no need to touch components for copy changes.

## Design tokens

Defined once in `src/index.css` under `@theme`:

| Token | Value | Use |
|-------|-------|-----|
| `--color-canvas` | `#edf0f4` | section background |
| `--color-ink` | `#202a4d` | headings |
| `--color-muted` | `#7d7d7d` | body copy |
| `--color-muted-2` | `#9ba1a5` | nav links / captions |
| `--color-accent` | `#ffcb21` | quote badges / accents |

Type: H1 = Google Sans Flex 48/500 (−1.92px) · content headings = Google Sans Flex 30/500 · section labels = Google Sans 24/500 · body = Google Sans Flex 16/400 · nav = Geist 16/500 · buttons = Inter 16/500.

## Notes / things you may want to wire up

- **Nav anchors:** `Works` → `#works`, `About` → `#about` scroll to in-page sections. `Blogs` → `/blogs` is a placeholder route to build later.
- **Case-study links** (`Read More` / `Read Case Study`) currently point to the live `akhilkrishnan.me/*` pages and external sites. Update them in `src/data.ts` when you build new case-study pages here.

## Deploy

Static output in `dist/`. Drop it on **Vercel**, **Netlify**, **Cloudflare Pages**, or GitHub Pages. On Vercel/Netlify just connect the repo — framework preset **Vite**, build `npm run build`, output `dist`.
