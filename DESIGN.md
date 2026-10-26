# Design System — Taha Siddiqi Portfolio

Theme: **quiet technical.** A near-monochrome, document-like layout with one accent, soft
rounded surfaces, and a mono label system. Light by default; dark mode is a visitor choice
(`localStorage.theme = 'dark'`), applied before first paint from `index.html`.

## Principles
1. **Content first.** Everything is data-driven from `src/data/content.js` and the Markdown
   posts in `src/content/writing/`. Layouts are reusable patterns in `src/patterns/`.
2. **One accent.** IBM blue in light mode, cyan in dark mode, used for links, hover states,
   active nav, the "Open to roles" pill, and small accents on cards. Never under body text.
3. **Soft, not flat.** Cards use `rounded-lg`/`rounded-xl`, hairline borders, and a subtle
   lift + shadow on hover. Project cards carry a faint radial accent glow and an `ink` icon tile
   (matching the favicon: ink square, white T, accent dot).
4. **Mono labels.** Section headers, meta, and row labels use the `.lbl` class: IBM Plex Mono,
   11px, uppercase, 0.12em tracking, `ink.faint`.
5. **Motion is a whisper.** `Reveal` fades/translates on mount; page transitions are a 250ms
   fade. `prefers-reduced-motion` disables all of it.
6. **Production-ready.** Responsive at 390 / 768 / 1280, keyboard-navigable, visible focus
   rings, SEO/OG meta, code-split so the home page does not load the markdown stack.

## Color tokens (`src/index.css`, R G B triples for Tailwind alpha)
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `paper` | `#ffffff` | `#0b0f17` | page background |
| `surface` | `#ffffff` | `#121826` | raised surfaces |
| `muted` | `#f7f8fa` | `#0f1521` | chips, subtle washes |
| `line` | `#e5e5e5` | `#1e293b` | borders, dividers |
| `ink` | `#0a0a0a` | `#e2e8f0` | headings, primary text |
| `ink.soft` | `#525252` | `#94a3b8` | body text |
| `ink.faint` | `#6b7280` | `#748399` | labels, meta |
| `accent` | `#0f62fe` | `#38bdf8` | links, hover, active, pill |

Dark mode adds a 24px dot grid behind the page. Change the accent in one place: `--accent`.

## Typography
- **Text:** IBM Plex Sans 400–700 (Google Fonts). Headings 600, tight tracking.
- **Labels & code:** IBM Plex Mono 400–500.
- **Scale:** hero 30–36px · page h1 36–48px · card title 18px · body 16–18px · label 11px.
- **Articles:** `@tailwindcss/typography` (`prose-lg`, 42rem measure), `github-dark` code theme.

## Components (`src/components/ui.jsx`)
- **`Section`** — `max-w-content` (72rem), `px-6`; `muted` adds a grey wash.
- **`SectionHead`** — mono label title over an `ink` underline, optional right-side action.
- **`Button`** — `primary` (ink block), `outline` (hairline, rounded), `ghost` (underlined text); `size="sm"`.
- **`Badge`** — mono chip on `muted`.
- **`SpecRow`** — key/value row for spec blocks.
- **`Reveal`** — mount animation wrapper.

## Layout
- **Home:** 8/4 grid. Left: hero (headline, intro, cert pills, buttons) then "Selected Work"
  as OG-style cards. Right rail: photo over the Capabilities list, separated by a hairline.
- **Pages:** label → h1 → optional lead → content. No section numbers.
- **Nav:** sticky, blurred `paper/85`, name + "Open to roles" pill + role subtitle, links at
  `lg`, contact icons and theme toggle.

## Patterns (`src/patterns/`, see PATTERNS.md)
Each section has several interchangeable layouts registered in a `*_VARIANTS` array. The
`/lab` and `/caplab` routes render them all in the live theme; they are **dev-only** and are
not included in production builds.

## Accessibility
- Body contrast ≥ 4.5:1 in both themes. Focus ring `ring-2 ring-accent ring-offset-paper`.
- Alt text on images; `aria-label` on icon buttons; `aria-expanded` on toggles.
- Honors `prefers-reduced-motion`.

## Assets
- `npm run og` — regenerates social cards (case studies + pinned repos) into `public/og-images/` and `public/og.png`.
- `npm run resume` — renders `scripts/resume.html` to `public/resume.pdf`.
  Both need `npx playwright install chromium` once.
