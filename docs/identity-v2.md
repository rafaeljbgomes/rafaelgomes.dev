# Identity v2 — Calm Precision, Warm Bronze

This brief evolves `design-direction.md`. Where the two conflict, this file wins. Everything not mentioned here (progressive disclosure, project modal structure, content model, voice) stays as defined in `design-direction.md`.

Decided with Rafael on 2026-10-16. The tokens, components and page previews live in the design system artifact: https://claude.ai/artifact/MgdzJN8Qnfeycr1MjGwXCL

## Positioning in one line

> Rafael Gomes — Backend & DevOps Engineer. Systems built with clarity.

The name and role lead. The slogan supports.

## Personality

- **Calm & precise** — Apple product-page restraint: huge whitespace, big confident type, one idea per screen.
- **Sober and elegant** — no loud colour, no novelty effects. Quality is shown through spacing, alignment and typography.
- Primary reference: Apple product pages.

## Colour

Monochrome base with a single, sparingly used **warm bronze** accent.

| Token | Value | Use |
| --- | --- | --- |
| `--porcelain` (page) | `#F7F7F4` | Default background |
| `--surface` | `#FFFFFF` | Cards |
| `--ink` | `#141416` | Primary text |
| `--muted-ink` | `#5F646B` | Secondary text (≥ 5:1 on porcelain; replaces `#6E737A`, which fails at 4.45:1) |
| `--graphite-deep` | `#0A0B0D` | Dark contrast section |
| `--bronze` | `#7A5C34` | Accent on light backgrounds — small text, links, focus ring (≈ 5.7:1 on porcelain) |
| `--bronze-light` | `#C29B6A` | Accent on graphite (≈ 7.7:1 on `#0A0B0D`) |
| `--bronze-wash` | `rgba(138,106,63,0.08)` | Subtle tints, selection, hover fills |

Rules:

- Bronze appears in small doses only: eyebrow dot, links, focus ring, active carousel indicator, status highlights, one key word or rule per section at most.
- Never use bronze for large fills or gradients.
- Remove the glacier blue entirely (radial glows, icon tints, selection).
- Contrast numbers above are estimates from WCAG relative luminance; verify with a contrast checker when implemented.

## Typography

- **Geist** (via `next/font/google`) for headings, UI and body. It's cleaner and more precise than Space Grotesk.
- **Geist Mono** only for small metadata (project numbers, slide counts, stack labels, status).
- The hero H1 is the name plus role. Size it so the H1, support line and CTAs fit above the fold at 1440×900 and 1280×720.
- Section headings stay large but at most 3 lines on desktop.
- Body text is 16–18px with comfortable line length (~65ch).

## Hero

- Content: eyebrow (location · availability), H1 `Rafael Gomes`, role line `Backend & DevOps Engineer`, support line ("Systems built with clarity" + one sentence), and two CTAs (View projects, Contact).
- Visual: a **minimal "live-ish" system diagram** replaces the floating icon tiles. It's drawn as precise thin-line SVG:
  - `client → API gateway → services → queue → database`, plus a `CI → deploy` lane.
  - Subtle motion: a slow bronze pulse travels along the edges, nodes have a soft status dot.
  - It's static when `prefers-reduced-motion` is set. It's `aria-hidden`, with the meaning carried by the text.
- Remove the giant "RG" watermark and the background grid. They compete with the calm direction.

## Motion

Subtle:

- A one-time fade/slide on reveal (≤ 400ms, small distance).
- Content must never depend on JS to become visible. Render it visible by default and animate progressively, so print, full-page capture and slow devices are safe.
- Smooth hover/focus transitions and the diagram pulse are the only continuous motion.
- Fully honour `prefers-reduced-motion`.

## Layout & components

- One container width shared by the navbar and content, so edges align.
- Vary the section patterns instead of repeating the white card + grey pill everywhere:
  - Focus: three columns separated by hairlines, not three heavy cards.
  - Stack: a quiet typographic list.
  - Experience: a timeline.
  - Contact: one large statement with the links.
- Projects remain the dark graphite contrast moment.

## Accessibility fixes (required)

- Carousel dots: hit area ≥ 24×24px (visual dot can stay small).
- The logo link's accessible name must include its visible text.
- Add a mobile navigation (menu button + sheet) below `md`.
- Muted text must be ≥ 4.5:1 (see colour table).
- Fix project-card text clipping on desktop (slide width exceeds its container) and use `object-contain` or a tuned crop for screenshot previews.
- Visible bronze focus ring on every interactive element.
