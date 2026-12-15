# Design: the codex

The site is laid out as a bound book lying open, not as a web page of stacked cards.

## Bone structure
- **Spine** (`src/components/codex/Spine.tsx`). On screens 1200 px and wider, a fixed ink-green column on the left, like the bound edge of a book. It holds the four destinations (Atlas, Practice, Discovery, Sources), the atlas contents (chapters with their questions), the open chapter's sections with the current one marked as you scroll, and the reader's place in the lesson with a button back to it. Below 1200 px it becomes a header: destinations always visible, contents behind one "Contents" button that opens in place.
- **Folio**. Each page opens with a running head (book title on the left, chapter on the right), as in a printed book.
- **Opening spread**. The lesson stage is a two-page spread: verso (question, observation, text) at 45 per cent, a double-ruled gutter, recto (the plate) at 55 per cent. The plate stays in view while the verso text scrolls.
- **Rubrics**. Each later section carries a large copper Roman numeral in the left margin, separated by a rule, as manuscripts marked their divisions. The numerals match the spine's contents, so the reader can cross-reference by number.
- Navigation is derived from `src/content/atlas.ts`; a chapter is linked only once its route exists.

## Type
- **Alegreya** (Juan Pablo del Peral, Huerta Tipográfica; SIL OFL 1.1). Calligraphic book face built for long reading; its pen-shaped serifs carry the manuscript reference without imitation script. Questions at weight 800, sized from the width of the verso (container query units) so they set in two or three lines at every width. Latin, Latin Extended and Greek subsets.
- **Atkinson Hyperlegible Next** (Braille Institute; SIL OFL 1.1). Controls, plate labels and laboratory values. Chosen because it separates 1, l and I and 0 and O; its zero is slashed by design. Latin subsets only, so Greek letters in labels would fall back; keep Greek in serif text or equations.
- Both are self-hosted at build time by `next/font`. Licence checked on 2026-12-15 via Fontsource's records of the Google Fonts releases.
- Replaced: Source Serif 4 and IBM Plex Sans (the brief's defaults) on the renal chapter; Bricolage Grotesque and Newsreader on the heart failure sample.

## Colour
Parchment `#F8F5EB`, ink green `#153E39`, copper `#A7472D`, charcoal `#242724` as the brief sets. The spine is the only large ink field. No gradients (the radial wash behind the plate was removed), no shadows, no cards.

## Open questions for the editor
- Atkinson's slashed zero reads well in values but is unusual in prose figures such as "NG203". Swap to IBM Plex Sans if it distracts.
- The heart failure chapter is still the early prototype inside the new shell; it needs rebuilding in the Ibn Sina format.
