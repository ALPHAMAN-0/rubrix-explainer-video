# C4 Level 3: Component, Explainer Composition

This diagram zooms into the Explainer Composition container. It shows the React and TypeScript modules inside it and how they depend on each other. It is for developers who change scenes, captions or the motion helpers.

## Explainer Composition

The composition is one Remotion composition named `Explainer`. `Root` registers it; `Video` draws it frame by frame. The scenes are split into three files by story part.

```mermaid
flowchart TB
    subgraph compBoundary ["Explainer Composition [Container: React and TypeScript]"]
        entry["<b>Root</b><br/>[Component: Remotion Composition]<br/>Registers the Explainer composition, its size, fps and duration"]
        video["<b>Video</b><br/>[Component: React]<br/>Layers background, scenes, tab bar, caption and voice-over audio"]
        partA["<b>Scene Part A</b><br/>[Component: React]<br/>Scenes S01 to S06: the problem and the story"]
        partB["<b>Scene Part B</b><br/>[Component: React]<br/>Scenes S07 to S13: the scale and the six-step workflow"]
        partC["<b>Scene Part C</b><br/>[Component: React]<br/>Scenes S14 to S19: the outcome, team goals and closing"]
        ui["<b>UI Kit</b><br/>[Component: React]<br/>Scene wrapper, cards, chips, marks, tab bar and background"]
        caption["<b>Caption</b><br/>[Component: React]<br/>Word-by-word highlighted captions in chunks"]
        art["<b>Illustration Kit</b><br/>[Component: React SVG]<br/>Characters, props and charts drawn as SVG"]
        motion["<b>Motion Helpers</b><br/>[Component: TypeScript]<br/>cue(), springs, easing and seeded hash"]
        fonts["<b>Font Loader</b><br/>[Component: TypeScript]<br/>Loads the bundled woff2 faces before render"]
        theme["<b>Theme and Layout</b><br/>[Component: TypeScript]<br/>Colours, ratio, fps, end hold and safe zones"]
    end
    timing[("<b>Timing Data</b><br/>[Container: JSON]<br/>Word start and end times")]
    assets[("<b>Static Assets</b><br/>[Container: files]<br/>voice.mp3 and woff2 fonts")]

    entry -->|"Renders<br/>[React]"| video
    video -->|"Shows<br/>[React]"| partA
    video -->|"Shows<br/>[React]"| partB
    video -->|"Shows<br/>[React]"| partC
    video -->|"Shows captions from<br/>[React]"| caption
    video -->|"Waits for fonts using<br/>[delayRender]"| fonts
    partA -->|"Draws with"| ui
    partB -->|"Draws with"| ui
    partC -->|"Draws with"| ui
    partA -->|"Draws with"| art
    partB -->|"Draws with"| art
    partC -->|"Draws with"| art
    partA -->|"Times animation with<br/>[cue and springs]"| motion
    partB -->|"Times animation with<br/>[cue and springs]"| motion
    partC -->|"Times animation with<br/>[cue and springs]"| motion
    caption -->|"Reads the word list from"| motion
    motion -->|"Reads word timings using<br/>[JSON import]"| timing
    fonts -->|"Loads faces using<br/>[staticFile]"| assets
    ui -->|"Reads colours and sizes from"| theme
    caption -->|"Reads sizes from"| theme

    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    class timing,assets c4container
    class entry,video,partA,partB,partC,ui,caption,art,motion,fonts,theme c4component
    style compBoundary fill:none,stroke:#444444,stroke-dasharray:5 5
```

### Elements

| Element | Type | Technology | Responsibility | Source path |
|---------|------|------------|----------------|-------------|
| Root | Component | Remotion `Composition` | Registers `Explainer`; sets size, fps and duration from the timing data | `src/Root.tsx`, `src/index.ts` |
| Video | Component | React | Layers the background, the three scene parts, the tab bar, the caption and the audio; loads fonts | `src/Video.tsx` |
| Scene Part A | Component | React | Scenes S01 to S06 (0 to 47 s) | `src/scenes/partA.tsx` |
| Scene Part B | Component | React | Scenes S07 to S13 (47 to 110 s) | `src/scenes/partB.tsx` |
| Scene Part C | Component | React | Scenes S14 to S19 (110 s to the end) | `src/scenes/partC.tsx` |
| UI Kit | Component | React | Shared wrappers and widgets: `Scene`, `Pop`, `Card`, `Chip`, `Stamp`, `Mark`, `Beam`, `FlowDots`, `TabBar`, `Background` | `src/components/ui.tsx` |
| Caption | Component | React, `Intl.Segmenter` | Groups words into chunks of at most 3 words or 24 grapheme clusters and highlights the spoken word | `src/components/Caption.tsx` |
| Illustration Kit | Component | React and SVG | Draws people, school, phone, laptop, clock, charts and other props | `src/art/kit.tsx` |
| Motion Helpers | Component | TypeScript | `cue()` finds a word's time; `sp`, `ease`, `inOut` and `countAt` animate; `hash` gives repeatable randomness | `src/motion.ts` |
| Font Loader | Component | TypeScript, `FontFace` | Loads seven bundled faces and holds rendering until they load | `src/fonts.ts` |
| Theme and Layout | Component | TypeScript | Colour roles, the `RATIO` switch, fps, end hold, and the 16:9 and 9:16 zones | `src/theme.ts`, `src/layout.ts`, `src/config.ts` |

No component diagram for Remotion Studio or the Video Renderer: both are Remotion tools started by npm scripts, and the project adds no components to them.

No component diagram for Timing Data, Static Assets or Rendered Video: they are data and media files.

### Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| Root | Video | Renders the composition | React |
| Video | Scene Part A, B, C | Shows the scenes in time order | React |
| Video | Caption | Shows the caption for the current time | React |
| Video | Font Loader | Holds the first frame until fonts load | `delayRender` and `continueRender` |
| Scene Parts | UI Kit | Draws with shared wrappers and widgets | React |
| Scene Parts | Illustration Kit | Draws characters and props | React and SVG |
| Scene Parts | Motion Helpers | Times each animation to a spoken word | `cue()`, springs and easing |
| Caption | Motion Helpers | Reads the word list | Module import |
| Motion Helpers | Timing Data | Reads word timings | JSON import |
| Font Loader | Static Assets | Loads woff2 files | `staticFile` |
| UI Kit | Theme and Layout | Reads colours and sizes | Module import |
| Caption | Theme and Layout | Reads colours and sizes | Module import |

**Evidence:** `src/Root.tsx`, `src/index.ts`, `src/Video.tsx`, `src/scenes/partA.tsx`, `src/scenes/partB.tsx`, `src/scenes/partC.tsx`, `src/components/ui.tsx`, `src/components/Caption.tsx`, `src/art/kit.tsx`, `src/motion.ts`, `src/fonts.ts`, `src/theme.ts`, `src/layout.ts`, `src/config.ts`
