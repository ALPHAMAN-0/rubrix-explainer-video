# C4 Level 1: System Context, Rubrix Explainer Video

This diagram shows the explainer video project as one system, the two kinds of people who use it, and the external systems it touches. It is for everyone. The Rubrix Smart Script Grader is not drawn as a connected system, because this code has no link to it: the video only describes it.

```mermaid
flowchart TB
    viewer(["<b>Viewer</b><br/>[Person]<br/>Watches the Bengali explainer video"])
    maintainer(["<b>Maintainer</b><br/>[Person]<br/>Edits scenes, text and timing, then previews and renders"])
    project["<b>Rubrix Explainer Video</b><br/>[Software System]<br/>Builds the animated explainer video from source code"]
    releases["<b>GitHub Releases</b><br/>[External System]<br/>Hosts the rendered MP4 for download"]
    chrome["<b>Headless Chrome</b><br/>[External System]<br/>Draws each frame of the video"]

    maintainer -->|"Previews and renders using<br/>[npm scripts]"| project
    maintainer -->|"Uploads the rendered MP4 using<br/>[HTTPS] (inferred)"| releases
    viewer -->|"Downloads the MP4 using<br/>[HTTPS]"| releases
    project -->|"Draws frames using<br/>[headless browser]"| chrome

    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4system fill:#1168bd,stroke:#0b4884,color:#ffffff
    classDef c4external fill:#999999,stroke:#6b6b6b,color:#ffffff
    class viewer,maintainer c4person
    class project c4system
    class releases,chrome c4external
```

## Elements

| Element | Type | Technology | Responsibility |
|---------|------|------------|----------------|
| Viewer | Person | Not applicable | Watches the finished video with Bengali voice-over and captions |
| Maintainer | Person | Not applicable | Changes the scenes, text and timing; previews and renders the video |
| Rubrix Explainer Video | Software system | Remotion 4, React 19, TypeScript 5 | Builds the explainer video from source code |
| GitHub Releases | External system | Hosting for release files | Holds the rendered MP4 for download (README) |
| Headless Chrome | External system | Chromium, downloaded by Remotion on first render (README) | Draws each frame during rendering |

## Relationships

| From | To | Description | Protocol / technology |
|------|----|-------------|-----------------------|
| Maintainer | Rubrix Explainer Video | Previews in Studio and renders the MP4 | npm scripts (`dev`, `render`, `still`) |
| Maintainer | GitHub Releases | Uploads the rendered MP4 as a release file (manual step, inferred) | HTTPS |
| Viewer | GitHub Releases | Downloads the MP4 | HTTPS |
| Rubrix Explainer Video | Headless Chrome | Draws each frame | Headless browser |

**Evidence:** `README.md` (What this repository is for, Render the video, Requirements), `package.json` (scripts and dependencies), `src/Root.tsx`, `src/index.ts`
