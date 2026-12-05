# 5. Building block view

This section shows how the project is split into building blocks, and what each one is responsible for.

## Level 1: whitebox of the whole project

The project is one Remotion composition, plus the scripts that preview and render it. The containers are shown in [C4 Level 2](../03-c4-model/02-container.md).

| Building block | Responsibility | Source path |
|----------------|----------------|-------------|
| Entry point | Registers the Remotion root | `src/index.ts` |
| Root | Registers the `Explainer` composition with its size, fps and duration | `src/Root.tsx` |
| Video | Layers the background, the scenes, the tab bar, the caption and the voice-over audio; loads fonts | `src/Video.tsx` |
| Scene parts | Scenes S01 to S19, in three files | `src/scenes/` |
| UI kit | Shared wrappers and widgets: `Scene`, `Pop`, `Card`, `Chip`, `Stamp`, `Mark`, `Beam`, `FlowDots`, `TabBar`, `Background` | `src/components/ui.tsx` |
| Caption | Word-by-word highlighted captions | `src/components/Caption.tsx` |
| Illustration kit | SVG people, school, phone, laptop, clock, charts and props | `src/art/kit.tsx` |
| Motion helpers | `cue()`, springs, easing, counters and the seeded hash | `src/motion.ts` |
| Font loader | Loads the seven bundled woff2 faces | `src/fonts.ts` |
| Configuration | Ratio, fps, end hold, layout zones and colour roles | `src/config.ts`, `src/layout.ts`, `src/theme.ts` |
| Timing data | Start and end time of each of the 374 spoken words | `src/timing.json` |
| Correction log | Each subtitle correction with its reason (not read by the code) | `src/corrections.json` |
| Assets | The voice-over and the fonts | `public/voice.mp3`, `public/fonts/` |

## Level 2: inside the Explainer Composition

The composition is detailed in [C4 Level 3](../03-c4-model/03-component.md). The scene parts are the largest blocks:

| Scene part | Scenes and time window (from the `Scene` wrapper) | Source path |
|------------|---------------------------------------------------|-------------|
| Part A | S01 to S06, 0 to 47.0 s: the problem and the story | `src/scenes/partA.tsx` |
| Part B | S07 to S13, 47.0 to 110.3 s: the scale and the six-step workflow | `src/scenes/partB.tsx` |
| Part C | S14 to S19, 110.3 to 170 s: the outcome, the team goals and the closing card. The composition ends at 162.15 s. | `src/scenes/partC.tsx` |

Scene windows in the table are the `from` and `to` values in the code. The README and `PROGRESS.md` list a different, 16-row scene table; see [§11](11-risks-and-technical-debt.md).

### Important interfaces

- `cue(sub, after, lead)` in `src/motion.ts` returns the time a word is spoken, minus a lead (default 0.08 s). It throws an error if no word matches.
- `Caption` reads the same word list as `cue()` and chunks it into at most 3 words or 24 grapheme clusters, split at a gap of more than 0.45 s and at punctuation.
- `TabBar` takes the six step names, the six times, and the window in which it is visible.
- `staticFile()` gives the voice-over and font paths.

**Evidence:** `src/index.ts`, `src/Root.tsx`, `src/Video.tsx`, `src/scenes/partA.tsx`, `src/scenes/partB.tsx`, `src/scenes/partC.tsx`, `src/components/ui.tsx`, `src/components/Caption.tsx`, `src/art/kit.tsx`, `src/motion.ts`, `src/fonts.ts`
