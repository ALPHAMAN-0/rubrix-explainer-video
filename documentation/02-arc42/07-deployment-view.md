# 7. Deployment view

This section describes where the project runs and how the video reaches its viewers. The project has no server. It runs on a developer's machine, and the rendered file is published by hand.

## Infrastructure

- **Development and rendering:** a developer machine with Node.js 18 or newer and npm or pnpm. Remotion Studio and the Video Renderer both run there (README, Getting started).
- **Headless Chrome:** downloaded by Remotion on the first render (README). Later renders use the downloaded copy.
- **Publication:** the finished MP4 is attached to a release on GitHub Releases. The README names the release file and gives its size, about 32 MB. This is a manual step; no workflow file in the repository does it.

Deployment diagram: [C4 Deployment](../03-c4-model/05-deployment.md).

## Environments

| Environment | What runs there | How it is reached |
|-------------|-----------------|-------------------|
| Local development | Remotion Studio, the renderer, the composition | `npm run dev`, `npm run render`, `npm run still` |
| Published video | The MP4 file | The GitHub Releases page of this repository (README) |
| Production hosting | Not applicable: there is no hosted service | Not applicable |

## Build and run

These commands are the scripts in `package.json`, as documented in the README. They were not run for this documentation.

```bash
npm install            # or: pnpm install
npm run dev            # Remotion Studio, choose the "Explainer" composition
npm run render         # writes out/video.mp4
npm run still          # writes out/still.png
```

`out/` is ignored by git (`.gitignore`), so renders are never committed.

## Configuration

| Environment variable | Purpose | Required |
|----------------------|---------|----------|
| Not applicable | The code reads no environment variables. | Not applicable |

Settings that look like configuration live in code: the ratio, fps and end hold in `src/config.ts`, and the layout zones in `src/layout.ts`.

**Evidence:** `package.json`, `README.md` (Getting started, Render the video), `.gitignore`, `src/config.ts`, `src/layout.ts`
