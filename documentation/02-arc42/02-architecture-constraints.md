# 2. Architecture constraints

This section lists the limits the design must work within: the technology, the organisation and the conventions that the code already follows.

## Technical constraints

| Constraint | Background / evidence |
|------------|-----------------------|
| Node.js 18 or newer | README, Requirements section. `package.json` has no `engines` field, so this is not enforced. |
| npm or pnpm | Both `package-lock.json` and `pnpm-lock.yaml` are tracked. |
| Remotion 4.0.548 (`remotion`, `@remotion/cli`, `@remotion/paths`) | `package.json` |
| React 19.1.0 and react-dom 19.1.0; `@types/react` 19.1.8 | `package.json` |
| TypeScript 5.8.3; JSX `react-jsx`; target ES2020; `noEmit` | `package.json`, `tsconfig.json` |
| Frame size 1920 × 1080 (16:9), 30 fps, end hold 1 s | `src/layout.ts`, `src/config.ts` |
| Voice-over of 161.15 s in `public/voice.mp3`; 4,865 frames in total | `src/timing.json` (duration), `src/Root.tsx` (frame count) |
| Headless Chrome, downloaded by Remotion on the first render | README, Requirements section |
| Fonts are bundled, so the render is offline | `src/fonts.ts`, `public/fonts/` |

## Organisational constraints

| Constraint | Background / evidence |
|------------|-----------------------|
| Remotion licence: free for individuals and small teams; larger companies need a company licence | README, Credits section |
| Concept, story and voice-over are credited to the Rubrix team | README, Credits section. The team is the content owner; no names are recorded here. |
| No deadline, course or sponsor context is stated in the repository | Not applicable: none stated in the repo. |

## Conventions

| Convention | Background / evidence |
|------------|-----------------------|
| Code comments and the production log are written in Bengali | `src/config.ts`, `src/theme.ts`, `src/motion.ts`, `PROGRESS.md` |
| One React component per scene, named `S01` to `S19`, grouped in three part files | `src/scenes/partA.tsx`, `partB.tsx`, `partC.tsx` |
| Colours are named by role (`bg`, `accent`, `text`, `good`, `warn`, `bad`), not by shade | `src/theme.ts` |
| Story times are written as seconds in the `Scene` wrapper (`from`, `to`) | `src/scenes/*.tsx` |
| Type checking is loose: `strict` is `false` | `tsconfig.json` |
| No lint, formatter or test configuration is tracked | Tracked file list: no ESLint, Prettier, Vitest or Jest files |
