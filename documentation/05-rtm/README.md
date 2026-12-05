# Requirements Traceability Matrix

The requirements below were traced against commit `eb85278` on 2026-12-06. They come from two sources: the written requirements in `README.md` (feature list, video specifications, render commands, customising table and credits), and behaviour that the code clearly implements, marked `Inferred from code`. No test files exist in the repository, so no requirement has an automated test.

**Status legend:** `Implemented` (code exists and does what the requirement says) · `Partial` (some of it exists) · `Not implemented` (stated but missing in code) · `Unverified` (code exists, but reading it cannot tell whether it works) · `Removed` (dropped, kept for history).

## Functional requirements

| ID | Requirement | Source | Design | Implementation | Verification | Status |
|----|-------------|--------|--------|----------------|--------------|--------|
| FR-01 | The video renders at 1920 × 1080, 30 fps, with H.264 video and AAC audio | `README.md` | [§4 Solution strategy](../02-arc42/04-solution-strategy.md), [ADR-0002](../04-adr/0002-use-remotion-react-for-the-video.md) | `src/config.ts`, `src/layout.ts`, `src/Root.tsx`, `package.json` | None (no automated test) | Implemented |
| FR-02 | Animations start on the spoken word, using word timings from the voice-over | `README.md` | [§6 Runtime view](../02-arc42/06-runtime-view.md), [ADR-0003](../04-adr/0003-sync-animation-to-voice-with-word-timings.md) | `src/motion.ts`, `src/timing.json`, `src/Video.tsx`, `public/voice.mp3` | None (no automated test) | Implemented |
| FR-03 | Captions show the narration burned into the frame, highlighted word by word | `README.md` | [§5 Building block view](../02-arc42/05-building-block-view.md), [§8 Crosscutting concepts](../02-arc42/08-crosscutting-concepts.md) | `src/components/Caption.tsx` | None (no automated test) | Implemented |
| FR-04 | The explainer plays 19 scene components in three parts, from the problem to the closing card | `README.md` | [§5 Building block view](../02-arc42/05-building-block-view.md), [C4 Level 3](../03-c4-model/03-component.md) | `src/scenes/partA.tsx`, `src/scenes/partB.tsx`, `src/scenes/partC.tsx`, `src/Video.tsx` | None (no automated test) | Implemented |
| FR-05 | A six-step tab bar shows Prepare, Upload, Clean, Read, Evaluate and Approve during the solution section | `README.md` | [§5 Building block view](../02-arc42/05-building-block-view.md) | `src/Video.tsx`, `src/components/ui.tsx` | None (no automated test) | Implemented |
| FR-06 | The background darkens during the late-night scenes | `Inferred from code` | [§5 Building block view](../02-arc42/05-building-block-view.md) | `src/Video.tsx` | None (no automated test) | Implemented |
| FR-07 | The video explains the six-step workflow of the external Rubrix Smart Script Grader, the subject of the video | `README.md` | [§3 Context and scope](../02-arc42/03-context-and-scope.md) | `src/scenes/partB.tsx` | None (no automated test) | Implemented |
| FR-08 | Maintainers preview the composition in Remotion Studio with `npm run dev` | `README.md` | [§7 Deployment view](../02-arc42/07-deployment-view.md), [C4 Level 2](../03-c4-model/02-container.md) | `src/index.ts`, `src/Root.tsx`, `package.json` | None (no automated test) | Implemented |
| FR-09 | Maintainers render the MP4 with `npm run render` and one PNG frame with `npm run still` | `README.md` | [§7 Deployment view](../02-arc42/07-deployment-view.md) | `package.json`, `src/index.ts` | None (no automated test) | Implemented |
| FR-10 | Maintainers change the colours in one theme file | `README.md` | [§8 Crosscutting concepts](../02-arc42/08-crosscutting-concepts.md), [ADR-0005](../04-adr/0005-draw-illustrations-as-svg-in-code.md) | `src/theme.ts` | None (no automated test) | Implemented |
| FR-11 | Each subtitle correction is logged with its reason | `README.md` | [§8 Crosscutting concepts](../02-arc42/08-crosscutting-concepts.md) | `src/corrections.json`, `input/Version1_ben.original.srt`, `input/Version1_ben.corrected.srt` | None (no automated test) | Implemented |
| FR-12 | Maintainers replace the voice-over and regenerate the word timings | `README.md` | [§11 Risks and technical debt](../02-arc42/11-risks-and-technical-debt.md), [ADR-0003](../04-adr/0003-sync-animation-to-voice-with-word-timings.md) | `public/voice.mp3`, `src/timing.json` | None (no automated test) | Partial |
| FR-13 | Maintainers switch the layout to 9:16 by changing `RATIO` | `README.md` | [§11 Risks and technical debt](../02-arc42/11-risks-and-technical-debt.md) | `src/config.ts`, `src/layout.ts` | None (no automated test) | Partial |

## Non-functional requirements

| ID | Requirement | Source | Design | Implementation | Verification | Status |
|----|-------------|--------|--------|----------------|--------------|--------|
| NFR-01 | The same source gives the same frames on every render | `README.md` | [§8 Crosscutting concepts](../02-arc42/08-crosscutting-concepts.md), [§10 Quality requirements](../02-arc42/10-quality-requirements.md) | `src/motion.ts`, `src/art/kit.tsx`, `src/scenes/partA.tsx` | None (no automated test) | Implemented |
| NFR-02 | The video renders offline, because the fonts are bundled | `README.md` | [§8 Crosscutting concepts](../02-arc42/08-crosscutting-concepts.md), [ADR-0004](../04-adr/0004-bundle-fonts-for-offline-rendering.md) | `src/fonts.ts`, `public/fonts/` | None (no automated test) | Implemented |
| NFR-03 | Bengali captions never split a conjunct, because chunks count grapheme clusters | `README.md` | [§8 Crosscutting concepts](../02-arc42/08-crosscutting-concepts.md), [§10 Quality requirements](../02-arc42/10-quality-requirements.md) | `src/components/Caption.tsx` | None (no automated test) | Implemented |
| NFR-04 | The encoded video uses H.264 at CRF 18, yuv420p pixels and AAC audio | `README.md` | [§7 Deployment view](../02-arc42/07-deployment-view.md) | `package.json` | None (no automated test) | Implemented |
| NFR-05 | Source is type-checked with the TypeScript settings in the project | `Inferred from code` | [§2 Architecture constraints](../02-arc42/02-architecture-constraints.md) | `tsconfig.json` | None (no automated test) | Partial |
| NFR-06 | Runs on Node.js 18 or newer with npm or pnpm | `README.md` | [§2 Architecture constraints](../02-arc42/02-architecture-constraints.md), [§7 Deployment view](../02-arc42/07-deployment-view.md) | `package.json`, `package-lock.json`, `pnpm-lock.yaml` | None (no automated test) | Partial |
| NFR-07 | Colours, aspect ratio, fps and timing data live in config files, not in scene code | `Inferred from code` | [§8 Crosscutting concepts](../02-arc42/08-crosscutting-concepts.md), [ADR-0005](../04-adr/0005-draw-illustrations-as-svg-in-code.md) | `src/theme.ts`, `src/config.ts`, `src/timing.json` | None (no automated test) | Implemented |

## Coverage summary

| Measure | Count |
|---------|-------|
| Requirements | 20 (13 FR, 7 NFR) |
| With an automated test | 0 |
| Implemented / Partial / Not implemented / Unverified / Removed | 16 / 4 / 0 / 0 / 0 |

## Gaps

- **No automated test:** every requirement (FR-01 to FR-13 and NFR-01 to NFR-07). The repository has no test files and no test script.
- **Partial:** FR-12 (no script in the repository regenerates `src/timing.json`), FR-13 (scene coordinates are set for 16:9 only), NFR-05 (`tsconfig.json` sets `noEmit`, but no script runs the type check), NFR-06 (the README states Node.js 18 or newer; `package.json` has no `engines` field).
- **Stated but not implemented:** none found.
- **Unverified:** none. Rendering results were not checked by running the project; this documentation did not run it.
