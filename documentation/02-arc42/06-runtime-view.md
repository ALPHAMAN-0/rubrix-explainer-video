# 6. Runtime view

This section follows three scenarios: rendering the MP4, previewing in Studio, and the caption update that happens on every frame.

## 6.1 Rendering the MP4 (`npm run render`)

The maintainer starts the render. The Remotion CLI evaluates the `Explainer` composition once for each of the 4,865 frames, and a headless browser captures each one. The encoder writes `out/video.mp4`.

```mermaid
sequenceDiagram
    participant M as Maintainer
    participant R as Video Renderer
    participant C as Explainer Composition
    participant H as Headless Chrome
    participant O as Rendered Video
    M->>R: Runs npm run render
    R->>C: Reads the Explainer composition (4,865 frames at 30 fps)
    C->>C: Root sets the duration from the timing data and the 1 s end hold
    loop each frame
        C->>C: Video draws background, scenes, tab bar and caption
        R->>H: Captures the frame
    end
    R->>O: Writes out/video.mp4 (H.264 at CRF 18, yuv420p, AAC audio)
```

Notable points:

- The frame count is `ceil((duration + HOLD_SEC) × FPS)`: `ceil((161.149 + 1.0) × 30)` = 4,865 (`src/Root.tsx`).
- Frames wait for the fonts. `loadFonts()` in `src/Video.tsx` calls `delayRender` and `continueRender` in `src/fonts.ts`.
- The encoder options are in the `render` script in `package.json`.

## 6.2 Previewing in Remotion Studio (`npm run dev`)

The maintainer opens Studio, selects the Explainer composition, scrubs the timeline and plays it with audio. The audio is `public/voice.mp3`, loaded by `Video` through `staticFile`.

```mermaid
sequenceDiagram
    participant M as Maintainer
    participant S as Remotion Studio
    participant C as Explainer Composition
    participant A as Static Assets
    M->>S: Runs npm run dev and opens the browser
    S->>C: Loads the Explainer composition from src/index.ts
    C->>A: Loads voice.mp3 and the fonts
    S-->>M: Shows the timeline with audio and the current frame
    M->>S: Scrubs or plays
    S->>C: Draws the frame at the chosen time
```

Notable points:

- Studio uses the entry point `src/index.ts`, which calls `registerRoot`.
- Changes to scene files show up in Studio without a render. A preview is the fastest way to check a timing change.

## 6.3 Caption update on each frame

On every frame, `Video` draws `Caption` for the current time. `Caption` finds the chunk that is on screen and the word that is being spoken. The word list is loaded once from the timing data.

```mermaid
sequenceDiagram
    participant V as Video
    participant K as Caption
    participant M as Motion Helpers
    participant T as Timing Data
    T-->>M: Word list loaded at import (374 words)
    V->>K: Draws the caption for the current time
    K->>M: Reads the chunked word list
    K-->>V: Current chunk and the active word, or nothing between chunks
```

Notable points:

- Chunks are built once, when the module loads, with at most 3 words or 24 grapheme clusters each. A gap of more than 0.45 s, or a word ending in punctuation, closes a chunk.
- The chunk stays on screen until the next chunk starts or 0.35 s after its last word.
- Error path: `cue()` in `src/motion.ts` throws `cue not found` when a scene asks for a word that is not in `src/timing.json`. A text change that removes the word stops the render at that point.

**Evidence:** `src/Root.tsx`, `src/Video.tsx`, `src/fonts.ts`, `src/index.ts`, `src/motion.ts`, `src/components/Caption.tsx`, `src/timing.json`, `package.json`
