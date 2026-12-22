# Design

Current design decisions for this site. It is being redesigned one section at a time, so each decision says what it already covers. Where this file and the older briefs in `docs/` disagree, this file wins.

## Direction

- **Mode:** product/technical. Calm and precise, monochrome, with real evidence instead of decoration.
- **Reader:** someone hiring for a junior backend role, skimming. The best projects must be visible without interaction.

## Type

- **Instrument Sans** for everything (whole site, on trial since 2026-12-22). It replaces Space Grotesk, whose quirky letterforms dominated at large sizes. Geist was considered and dropped because it is now a default on developer sites.
- **IBM Plex Mono** for real code and values. Other sections still use it for labels; remove those as they are redesigned.
- Projects section scale from 1024 px up: 52 px project names, 22 px lead, 17 px body, 14 px code. Semibold for names, medium for links, regular for text.

## Colour

- Projects section: `graphite-deep` ground, `porcelain` text, `muted-graphite` for secondary text, `porcelain` at 15% for hairlines. No accent colour.
- The ground runs edge to edge. It is not a rounded panel.

## Projects section

- Two features, then a plain list. Content comes from `card` and `featured` in `src/lib/data.ts`; the full story stays in the detail dialog.
- ClinicFlow leads with a full-width, uncropped screenshot. The dissertation leads with text and then shows the result of its own demo. Don't turn them into alternating image/text rows.
- Shared 5/7 column split from 1024 px up (one column below it) and a 1232 px container.
- Status, dates and technologies are written as plain words. No pills, status dots, row arrows or separator dots.
- Links are underlined text. A project name or "How I built it" opens the dialog.
- 8 px radius on the screenshot only. No shadows and no scroll animation.

## Not redesigned yet

Hero, Focus, Background, Contact, navigation and the project dialog still use the previous style (glacier accent, soft cards, pills). The bronze accent from the identity v2 brief (`docs/identity-v2` branch) is not used in the projects section; decide on it when the hero is redesigned.
