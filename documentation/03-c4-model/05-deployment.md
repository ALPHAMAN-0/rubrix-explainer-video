# C4 Deployment: where the parts run

This supplementary diagram shows where the containers run. The project has no server. It runs on a developer's machine with Node.js, and the finished MP4 is published as a file on GitHub Releases. It is for developers and maintainers.

```mermaid
flowchart TB
    subgraph dev ["Developer machine [Deployment node: Node.js 18 or newer]"]
        studioI["<b>Remotion Studio</b><br/>[Container: Remotion dev server]"]
        rendererI["<b>Video Renderer</b><br/>[Container: Remotion CLI]"]
        compI["<b>Explainer Composition</b><br/>[Container: React and TypeScript]"]
        assetsI[("<b>Static Assets</b><br/>[Container: files in public/]")]
        outputI[("<b>Rendered Video</b><br/>[Container: MP4 in out/]")]
    end
    subgraph gh ["GitHub Releases [Deployment node: release file hosting]"]
        mp4["<b>rubrix-explainer-1080p.mp4</b><br/>[Artifact: release asset, about 32 MB]"]
    end

    studioI -->|"Loads and displays<br/>[in-browser bundle]"| compI
    rendererI -->|"Renders frames of<br/>[in-process bundle]"| compI
    compI -->|"Loads voice-over and fonts using<br/>[staticFile paths]"| assetsI
    rendererI -->|"Writes the encoded video to<br/>[file]"| outputI
    outputI -->|"Uploaded by hand as a release asset<br/>[HTTPS] (manual, README)"| mp4

    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4artifact fill:#ffffff,stroke:#438dd5,color:#000000,stroke-dasharray:3 3
    class studioI,rendererI,compI,assetsI,outputI c4container
    class mp4 c4artifact
    style dev fill:none,stroke:#444444
    style gh fill:none,stroke:#444444
```

Legend: blue boxes are containers; the dashed white box is the published artifact.

## Environments

| Environment | What runs there | How it is reached |
|-------------|-----------------|-------------------|
| Local development | Remotion Studio, Video Renderer, the composition | `npm run dev`, `npm run render`, `npm run still` on the developer's machine |
| Published video | The MP4 file | Download from the GitHub Releases page of this repository (README) |
| Production hosting | Not applicable: there is no hosted service and no server code | Not applicable |

## Build and run

These commands come from `package.json` and the README. This documentation did not run them.

```bash
npm install            # or: pnpm install
npm run dev            # opens Remotion Studio; pick the "Explainer" composition
npm run render         # writes out/video.mp4 (H.264, CRF 18, yuv420p, AAC)
npm run still          # writes out/still.png (one frame)
```

On the first render, Remotion downloads a headless Chrome build (README). Rendering works offline after that, because the fonts are bundled.

## Configuration

| Environment variable | Purpose | Required |
|----------------------|---------|----------|
| Not applicable | The code reads no environment variables (no `process.env` use in `src/`). | Not applicable |

The aspect ratio, fps and end hold are set in `src/config.ts`, not in environment variables.

**Evidence:** `package.json` (scripts), `README.md` (Getting started, Render the video), `src/config.ts`, `src/Root.tsx`, `.gitignore` (the render output folder is ignored)
