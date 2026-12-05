# 3. Context and scope

This section shows who uses the project and what it exchanges with them, and where its scope ends.

## Business context

| Actor / partner | What it sends to the system | What it gets back |
|-----------------|-----------------------------|-------------------|
| Maintainer | Edited scenes, text, colours, timing data and npm commands | Studio preview, `out/video.mp4` and `out/still.png` |
| Viewer | A download request for the MP4 on GitHub Releases | The finished video, with Bengali voice-over and captions |
| Rubrix Smart Script Grader (external subject, no runtime link) | Nothing. The video describes its six-step workflow. | Nothing |

The grader's own software is not in this repository, and the code never calls it. It is named here only because the video is about it.

## Technical context

| Interface | Protocol / format | Channel |
|-----------|-------------------|---------|
| `npm run dev`, `npm run render`, `npm run still` | Command line (Node.js) | Local shell |
| Remotion Studio | HTTP on localhost, opened in a browser (inferred) | Local browser |
| Headless Chrome download | HTTPS, on the first render | Remotion's installer (README) |
| MP4 download | HTTPS file download | GitHub Releases page of this repository (README) |

The code reads no environment variables, so no endpoint is set through configuration. The only network use described in the repository is the Chrome download and the release file.

Diagram: [C4 Level 1: System Context](../03-c4-model/01-system-context.md).

## Scope

**Inside the system:**

- The React and TypeScript source in `src/`: the composition, scenes, captions, motion helpers and configuration.
- The word timings in `src/timing.json` and the subtitle files and correction log in `input/` and `src/corrections.json`.
- The bundled voice-over and fonts in `public/`.
- The npm scripts that preview, render and capture a still.

**Outside the system:**

- The Rubrix Smart Script Grader itself. The video describes it; this repository does not contain it.
- Recording the voice-over. The recording is supplied as `public/voice.mp3`.
- Speech recognition. `PROGRESS.md` records that the recognition model could not be downloaded, so the timings were made from the subtitles.
- Publishing the MP4. The README describes publication on GitHub Releases as a manual step.

**Evidence:** `README.md`, `package.json`, `src/Root.tsx`, `src/index.ts`, `src/motion.ts`, `PROGRESS.md`, `.gitignore`
