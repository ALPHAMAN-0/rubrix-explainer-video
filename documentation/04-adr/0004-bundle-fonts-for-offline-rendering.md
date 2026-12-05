---
status: accepted
date: 2026-12-05
decision-makers: project maintainers
---

# Bundle fonts in the repository for offline rendering

## Context and Problem Statement

Bengali text needs a font that has Bengali glyphs, and the English labels need a second font. The video must also render without network access. How should the fonts reach the renderer?

## Decision Drivers

* Bengali text must shape correctly in captions and labels (README).
* Rendering must work fully offline (README).
* Every frame must wait until the fonts are ready.

## Considered Options

* Bundle woff2 files in `public/fonts/` and load them with `FontFace` (chosen)
* Load the fonts from a web font service at render time (inferred)
* Rely on fonts installed on the machine (inferred)

## Decision Outcome

Chosen option: "Bundle woff2 files in `public/fonts/`", because the README states that rendering works fully offline, and `PROGRESS.md` records that Hind Siliguri was chosen for Bengali and Plus Jakarta Sans for Latin labels, copied from the Fontsource packages.

### Consequences

* Good, because rendering works offline (README).
* Good, because the `unicodeRange` subsets in `src/fonts.ts` keep Bengali and Latin glyphs apart.
* Good, because `delayRender` and `continueRender` in `src/fonts.ts` hold a frame until the fonts load.
* Bad, because the seven font files add about 0.2 MB to the repository.
* Bad, because a new font needs a new entry in `src/fonts.ts`.

### Confirmation

`src/fonts.ts` lists seven faces, all under `fonts/` in `public/`. `package.json` lists the `@fontsource/hind-siliguri` and `@fontsource/plus-jakarta-sans` packages that the files were copied from. Any new font shows up as a new entry in `src/fonts.ts`.

## Pros and Cons of the Options

### Load the fonts from a web font service at render time (inferred)

* Good, because no files are stored in the repository (inferred).
* Bad, because rendering would need network access (inferred).

### Rely on fonts installed on the machine (inferred)

* Good, because nothing is bundled (inferred).
* Bad, because glyph coverage and look would differ from machine to machine (inferred).

## More Information

Backfilled on 2026-12-06 from the code. Evidence: `src/fonts.ts`, `public/fonts/`, `package.json`, `PROGRESS.md` (section 2, written in Bangla), `README.md`. The original reasoning was not recorded; points marked (inferred) are reconstructed.

See also: [ADR index](README.md), [RTM NFR-02](../05-rtm/README.md#non-functional-requirements).
