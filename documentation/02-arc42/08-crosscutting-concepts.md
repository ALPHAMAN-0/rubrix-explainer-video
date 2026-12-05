# 8. Crosscutting concepts

This section describes the ideas that are used across the scenes, and the rules they follow.

## Timing and synchronisation

Every animation is timed by a word, not by a frame number. `src/timing.json` holds each spoken word with its start time `s`, its end time `e` and a cue number. `cue(sub, after, lead)` in `src/motion.ts` finds the first word whose text contains `sub` and that starts at or after `after`, then returns its start time minus `lead` (0.08 s by default), never below zero. `cueEnd` does the same for the end time. Springs and easing (`sp`, `ease`, `inOut`) start at those times. See [ADR-0003](../04-adr/0003-sync-animation-to-voice-with-word-timings.md).

## Text, fonts and captions

- Seven woff2 faces are bundled and loaded by `src/fonts.ts`. Hind Siliguri is used for Bengali text and Plus Jakarta Sans for English labels. Both stacks fall back to each other (`BN` and `EN` in `src/fonts.ts`). See [ADR-0004](../04-adr/0004-bundle-fonts-for-offline-rendering.md).
- The Bengali font's `unicodeRange` covers the Bengali block, so Latin text uses the Latin subset.
- `Caption` counts grapheme clusters with `Intl.Segmenter` in the `bn` locale, so a conjunct letter is never cut. Chunks hold at most 3 words or 24 grapheme clusters.

## Deterministic rendering

Rendering must give identical frames each time. The code has no clock and no network input. Anything "random", such as crowd placement or scribbles, comes from `hash(i)` in `src/motion.ts`, a sine-based seeded function. Scenes such as `partB.tsx` and `kit.tsx` call it with fixed seeds.

## Configuration and theming

- `src/config.ts` holds the `RATIO` switch (`"16:9"` or `"9:16"`), the fps (30) and the end hold (1.0 s).
- `src/layout.ts` holds the safe zones and sizes for both ratios. `px()` scales sizes by a factor `k` (0.7 for 16:9).
- `src/theme.ts` holds the colour roles. The navy background and amber highlight are the chosen palette.

The scene coordinates are designed for 16:9 only (see [§11](11-risks-and-technical-debt.md)).

## Error handling

- `cue()` throws `cue not found` with the word and the time, so a missing word stops the render with a clear message.
- `loadFonts()` in `src/fonts.ts` logs a font load failure with `console.error` and still releases the frame, so rendering continues with a fallback font.

## Logging

The only log call in the source is the `console.error` in `src/fonts.ts`. The project has no logging library.

## Security and secrets

- The source makes no network calls: there is no `fetch`, `XMLHttpRequest` or HTTP client in `src/`.
- The code reads no environment variables and stores no credentials.
- `.gitignore` excludes `.env` files, key files and credential files, and the render output in `out/`.

## Testing approach

Not applicable: there are no automated tests. The repository has no test files and no test script. Checks are manual, as described in the [Docs as Code guide](../01-docs-as-code/README.md#previewing-before-a-change-is-final). `PROGRESS.md` records that a low-resolution contact sheet of the whole video was checked before delivery.

## Internationalisation

The video is written for Bengali speech: Bengali digits (`toBn()` in `src/motion.ts`), Bengali labels in the tab bar, and Bengali captions. English words in the narration, such as product and model names, appear in Latin script and use the Latin font subset. The code does not switch languages at run time.

**Evidence:** `src/motion.ts`, `src/fonts.ts`, `src/components/Caption.tsx`, `src/config.ts`, `src/layout.ts`, `src/theme.ts`, `src/timing.json`, `src/Video.tsx`, `.gitignore`, `PROGRESS.md`
