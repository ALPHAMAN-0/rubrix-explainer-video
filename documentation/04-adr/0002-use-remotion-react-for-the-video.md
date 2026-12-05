---
status: accepted
date: 2026-12-05
decision-makers: project maintainers
---

# Use Remotion with React and TypeScript to build the video

## Context and Problem Statement

The explainer video must be re-rendered from source, edited as code, and animated in step with a recorded voice-over. How should the video be built so that its scenes, story and timing live in code?

## Decision Drivers

* The video can be re-rendered in full HD from the repository alone (README).
* Story, colours, captions and timing can be edited and rendered again (README).
* Scenes need reusable building blocks, and the animation needs to be driven by data.

## Considered Options

* Remotion with React and TypeScript
* A video editor project file, edited by hand (inferred)
* Frames drawn with a canvas library and encoded with FFmpeg (inferred)

## Decision Outcome

Chosen option: "Remotion with React and TypeScript", because it is the option that matches the goal of rendering from source and editing in code. The repository holds React components, a Remotion entry point and render scripts (`package.json`).

### Consequences

* Good, because each scene is a React component that uses shared widgets (`src/components/ui.tsx`).
* Good, because `npm run render` rebuilds the MP4 from source.
* Bad, because Remotion has its own licence: it is free for individuals and small teams, and larger companies need a company licence (README).
* Bad, because the first render downloads a headless Chrome build (README).

### Confirmation

`package.json` lists `remotion`, `@remotion/cli` and `@remotion/paths` at version 4.0.548. `src/Root.tsx` registers the `Explainer` composition with the Remotion API, and `src/index.ts` calls `registerRoot`. A switch to another video framework needs a new ADR.

## Pros and Cons of the Options

### A video editor project file, edited by hand (inferred)

* Good, because timeline editing is familiar to video editors (inferred).
* Bad, because project files are binary and hard to review in a diff (inferred).
* Bad, because timing cannot be tied to a voice-over by data (inferred).

### Frames drawn with a canvas library and encoded with FFmpeg (inferred)

* Good, because it has no framework licence (inferred).
* Bad, because layout, captions and frame timing would all be written from scratch (inferred).

## More Information

Backfilled on 2026-12-06 from the code. Evidence: `package.json`, `src/Root.tsx`, `src/index.ts`, `src/Video.tsx`, `README.md`. The original reasoning was not recorded; points marked (inferred) are reconstructed. Remotion: https://www.remotion.dev/

See also: [ADR index](README.md), [ADR-0003](0003-sync-animation-to-voice-with-word-timings.md).
