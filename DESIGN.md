# Design

Current design decisions for this site. Where this file and the older briefs in `docs/` disagree, this file wins.

## Direction

- **Mode:** product/technical. Calm and precise, monochrome, with real evidence instead of decoration.
- **Reader:** someone hiring for a junior backend role, skimming. The best projects must be visible without interaction.

## Type

- **Instrument Sans** for everything (whole site, on trial since 2026-12-22). It replaces Space Grotesk, whose quirky letterforms dominated at large sizes. Geist was considered and dropped because it is now a default on developer sites.
- **IBM Plex Mono** for real code and values.
- Projects section scale from 1024 px up: 52 px project names, 22 px lead, 17 px body, 14 px code. Semibold for names, medium for links, regular for text.

## Colour

- Projects section: `graphite-deep` ground, `porcelain` text, `muted-graphite` for secondary text, `porcelain` at 15% for hairlines. No accent colour.
- The ground runs edge to edge. It is not a rounded panel.

## Hero

- Type only: name and role as one two-tone headline (112 px on desktop), then what I do, what I'm looking for, and links. No watermark, icons, grid or illustration.
- Flat `porcelain` ground. One filled pill button; every other action is underlined text. Text sits on the same 5/7 split and 1232 px container as Projects.
- The navigation is plain text and scrolls away with the page. On phones the name is dropped from it because the headline follows.
- Projects comes right after the hero, before Skills (on trial). The system diagram once planned for the hero is in the ClinicFlow dialog.

## Projects section

- Two features, then a plain list. Content comes from `card` and `featured` in `src/lib/data.ts`; the full story stays in the detail dialog.
- ClinicFlow leads with a full-width, uncropped screenshot. The dissertation leads with text and then shows the result of its own demo. Don't turn them into alternating image/text rows.
- Shared 5/7 column split from 1024 px up (one column below it) and a 1232 px container.
- Status, dates and technologies are written as plain words. No pills, status dots, row arrows or separator dots.
- Links are underlined text. A project name or "How I built it" opens the dialog.
- 8 px radius on the screenshot only. No shadows and no scroll animation.

## Skills section

- A plain list in the shared 5/7 split: group in muted text, tools as words, hairlines between rows. No cards, icons, tags or proof text; the projects above are the proof.
- Content comes from `skillGroups` in `src/lib/data.ts`. List only tools I can show or explain. Architecture methods stay in the project stories.

## Two-tone statement

- One large semibold sentence or two, with the main point in `ink` and the rest in `muted-foreground`, like the hero headline. I liked it as an alternative for Skills, but a list is faster to scan there.
- Use it where the reader should take in one message, not look something up. On this page that is Contact only, so it stays special.

## Project dialog

- One scrolling page, not a dashboard: lead, one main picture or video, then problem, work, decisions and result, then the remaining media.
- Same words, type and hairlines as the section, on a 1/2 column split. Ground is `graphite-card-soft`, one step lighter than the section, so the panel reads as being on top.
- Fills the screen below 1024 px. Above that it is a 1120 px panel with a 12 px radius. The name and close button stay visible while scrolling.
- All media is shown at its own proportions with a caption; no carousel. Diagrams sit on white because several have transparent backgrounds. "Open full size" opens the original file.
- Videos show a poster frame of the result and download only when played.
- Don't repeat the picture already used in the section.

## Background section

- Same list as Skills: dates in muted text, then title, organisation and one plain sentence. Degrees come first.
- Titles match my CV. GECAD was a curricular internship, so it is "Research intern".

## Contact section and footer

- The two-tone statement on `graphite-deep`, so the page closes in the same voice as the hero and the same ground as Projects.
- It asks for a software engineering role and names backend as the focus, because I am also open to full-stack. The hero keeps "Backend engineer" as the one clear position.
- The button shows the email address itself, so it can be read or copied without a mail app. The footer is only my name and the year.

## Whole page

- Every section now follows this file. The glacier accent, soft cards, pills, small uppercase labels and scroll animation are gone. The bronze accent from the identity v2 brief (`docs/identity-v2` branch) is not used.
