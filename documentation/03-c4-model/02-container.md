# C4 Level 2: Container, inside the Rubrix Explainer Video system

This diagram opens the system box. It shows the runnable parts (the Studio preview, the renderer and the React composition), the files they read and write, and the people and external systems around them. It is for technical readers.

```mermaid
flowchart TB
    maintainer(["<b>Maintainer</b><br/>[Person]<br/>Edits the video and runs the npm scripts"])
    viewer(["<b>Viewer</b><br/>[Person]<br/>Watches the video"])
    releases["<b>GitHub Releases</b><br/>[External System]<br/>Holds the rendered MP4 for download"]
    chrome["<b>Headless Chrome</b><br/>[External System]<br/>Draws each frame"]

    subgraph boundary ["Rubrix Explainer Video [Software System]"]
        studio["<b>Remotion Studio</b><br/>[Container: Remotion 4 dev server]<br/>Previews the composition in a browser"]
        comp["<b>Explainer Composition</b><br/>[Container: React 19 and TypeScript]<br/>Draws scenes, captions, tab bar and motion"]
        renderer["<b>Video Renderer</b><br/>[Container: Remotion CLI]<br/>Renders frames and encodes the MP4 and the still"]
        assets[("<b>Static Assets</b><br/>[Container: files in public/]<br/>Voice-over and bundled fonts")]
        timing[("<b>Timing Data</b><br/>[Container: JSON in src/]<br/>Start and end time of every spoken word")]
        output[("<b>Rendered Video</b><br/>[Container: MP4 file in out/]<br/>Final H.264 and AAC video")]
    end

    maintainer -->|"Previews using<br/>[HTTP on localhost] (inferred)"| studio
    maintainer -->|"Runs npm run render using<br/>[shell]"| renderer
    maintainer -->|"Uploads the MP4 using<br/>[HTTPS] (inferred)"| releases
    viewer -->|"Downloads the MP4 using<br/>[HTTPS]"| releases
    studio -->|"Loads and displays<br/>[in-browser bundle]"| comp
    renderer -->|"Evaluates each frame of<br/>[in-process bundle]"| comp
    renderer -->|"Captures frames using<br/>[headless browser]"| chrome
    renderer -->|"Writes the video using<br/>[H.264 and AAC]"| output
    comp -->|"Loads voice-over and fonts using<br/>[staticFile paths]"| assets
    comp -->|"Reads word timings using<br/>[JSON import]"| timing

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4external fill:#999999,stroke:#6b6b6b,color:#ffffff
    class maintainer,viewer c4person
    class studio,comp,renderer c4container
    class assets,timing,output c4container
    class releases,chrome c4external
    style boundary fill:none,stroke:#444444,stroke-dasharray:5 5
```

## Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| Maintainer | Person | Not applicable | Edits the scenes and runs the npm scripts |
| Viewer | Person | Not applicable | Watches the finished video |
| Remotion Studio | Container | Remotion 4 dev server (`npm run dev`) | Previews the Explainer composition with audio, for scrubbing and editing |
| Explainer Composition | Container | React 19, TypeScript 5, Remotion 4 | Draws all scenes, captions, the tab bar and the night background |
| Video Renderer | Container | Remotion CLI (`npm run render`, `npm run still`) | Renders the frames, encodes `out/video.mp4` and writes `out/still.png` |
| Static Assets | Container (files) | Files in `public/` | Holds `voice.mp3` and the seven woff2 font files |
| Timing Data | Container (files) | JSON in `src/timing.json` | Holds the start and end time of each of the 374 spoken words |
| Rendered Video | Container (file) | MP4 in `out/` (git-ignored) | The output: 1920 × 1080, 30 fps, H.264 and AAC |
| GitHub Releases | External system | Release files | Hosts the published MP4 (README) |
| Headless Chrome | External system | Chromium, downloaded on first render (README) | Draws each frame |

## Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| Maintainer | Remotion Studio | Previews and scrubs the video | HTTP on localhost (inferred), browser |
| Maintainer | Video Renderer | Renders the MP4 and the still | npm scripts |
| Maintainer | GitHub Releases | Uploads the MP4 (manual, inferred) | HTTPS |
| Viewer | GitHub Releases | Downloads the MP4 | HTTPS |
| Remotion Studio | Explainer Composition | Loads and displays the composition | In-browser bundle |
| Video Renderer | Explainer Composition | Evaluates each of the 4,865 frames | In-process bundle |
| Video Renderer | Headless Chrome | Captures frames | Headless browser |
| Video Renderer | Rendered Video | Writes the encoded video | H.264 (CRF 18, yuv420p) and AAC |
| Explainer Composition | Static Assets | Loads the voice-over and fonts | `staticFile` paths |
| Explainer Composition | Timing Data | Reads word timings | JSON import |

**Evidence:** `package.json` (scripts), `src/index.ts`, `src/Root.tsx`, `src/Video.tsx`, `src/fonts.ts`, `src/motion.ts`, `src/timing.json`, `public/`, `.gitignore`, `README.md`
