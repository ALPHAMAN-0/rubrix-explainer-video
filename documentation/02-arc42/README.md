# arc42: the architecture of the explainer video project

The Rubrix Explainer Video project is one Remotion composition, written in React 19 and TypeScript 5, plus the npm scripts that preview it and render it to an MP4. The composition is made of a root registration, a video layer, three scene parts, shared UI and illustration kits, a caption component, motion helpers and configuration files. It reads a voice-over file, bundled fonts and a JSON file of word timings. It has no server, no database and no runtime network calls.

| § | Section | Summary |
|---|---------|---------|
| 1 | [Introduction and goals](01-introduction-and-goals.md) | What the video is for, its key features, four quality goals and the readers |
| 2 | [Architecture constraints](02-architecture-constraints.md) | Node.js, Remotion 4, React 19, TypeScript 5, the 1920 × 1080 format and the Remotion licence |
| 3 | [Context and scope](03-context-and-scope.md) | Viewers, the maintainer and GitHub Releases; the grader is only the video's subject |
| 4 | [Solution strategy](04-solution-strategy.md) | Build in code with Remotion, sync to word timings, bundle fonts, draw SVG |
| 5 | [Building block view](05-building-block-view.md) | The modules of the composition, from the root to the caption and the motion helpers |
| 6 | [Runtime view](06-runtime-view.md) | Rendering the MP4, previewing in Studio, and the caption update on each frame |
| 7 | [Deployment view](07-deployment-view.md) | Local development and rendering, publication on GitHub Releases, npm commands |
| 8 | [Crosscutting concepts](08-crosscutting-concepts.md) | Timing, fonts and captions, deterministic rendering, configuration, errors |
| 9 | [Architecture decisions](09-architecture-decisions.md) | The five ADRs: MADR format, Remotion, word timings, bundled fonts, SVG art |
| 10 | [Quality requirements](10-quality-requirements.md) | Quality tree and five quality scenarios with their measures |
| 11 | [Risks and technical debt](11-risks-and-technical-debt.md) | No tests, timing source, scene table drift, portrait layout, lock files |
| 12 | [Glossary](12-glossary.md) | Terms used in the code, the video and these docs |

## Quick tour

For a ten-minute overview, read:

1. [§1 Introduction and goals](01-introduction-and-goals.md) for what the video is and what matters most.
2. [§3 Context and scope](03-context-and-scope.md) for who uses it and what is outside it.
3. [§4 Solution strategy](04-solution-strategy.md) for the four main technical choices.
4. [§5 Building block view](05-building-block-view.md) for the modules, with [C4 Level 2](../03-c4-model/02-container.md) for the picture.

The diagrams are not copied here. They live in [C4 model](../03-c4-model/README.md).
