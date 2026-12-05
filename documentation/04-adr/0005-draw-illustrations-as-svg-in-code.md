---
status: accepted
date: 2026-12-05
decision-makers: project maintainers
---

# Draw illustrations as SVG in code

## Context and Problem Statement

The video needs people, props, charts and a background. The project is meant to be built from code alone. Where should the visuals come from?

## Decision Drivers

* No stock images or video clips (README).
* Each illustration must be animatable with the same helpers as the rest of the video.
* Colours must follow one theme (`src/theme.ts`).

## Considered Options

* SVG drawn by React components in the repository (chosen)
* Stock images and video clips (inferred)
* Illustrations drawn in an external vector tool and imported as files (inferred)

## Decision Outcome

Chosen option: "SVG drawn by React components in the repository", because the README states that every illustration is SVG with no stock media, and `src/art/kit.tsx` and `src/components/ui.tsx` draw everything in code with colours taken from `src/theme.ts`.

### Consequences

* Good, because each illustration is animated with the same springs and `cue()` calls as the rest of the scene (`src/motion.ts`).
* Good, because colours change in one file (`src/theme.ts`).
* Good, because the repository has no binary art files to version.
* Bad, because drawing people and props in code takes more effort than placing images (inferred).
* Bad, because "random" placement needs a seeded hash so that each render is the same (`hash` in `src/motion.ts`).

### Confirmation

No image or video file is imported by any file in `src/`. The only imported media are `public/voice.mp3` and the fonts. The illustration kit is `src/art/kit.tsx`, and the scene files import it.

## Pros and Cons of the Options

### Stock images and video clips (inferred)

* Good, because artwork can be found quickly (inferred).
* Bad, because licences and the look of the artwork are outside the project's control (inferred).

### Illustrations drawn in an external vector tool and imported as files (inferred)

* Good, because designers can use familiar tools (inferred).
* Bad, because the artwork cannot be animated by the same code and the files are binary (inferred).

## More Information

Backfilled on 2026-12-06 from the code. Evidence: `src/art/kit.tsx`, `src/components/ui.tsx`, `src/theme.ts`, `src/motion.ts`, `README.md`. The original reasoning was not recorded; points marked (inferred) are reconstructed.

See also: [ADR index](README.md), [ADR-0004](0004-bundle-fonts-for-offline-rendering.md).
