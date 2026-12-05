# Rubrix Explainer Video: documentation

This repository builds a 2 minute 42 second animated explainer video, in Bengali, in code. It is a [Remotion](https://www.remotion.dev/) project (React 19 and TypeScript) that draws every scene, character, chart and caption and keeps them in step with a recorded voice-over. The video introduces the Rubrix Smart Script Grader, an external exam-marking tool whose code is not in this repository.

## The five pillars

| # | Pillar | What it answers | Start here |
|---|--------|-----------------|------------|
| 1 | Docs as Code | How these docs are written, reviewed and kept current | [01-docs-as-code](01-docs-as-code/README.md) |
| 2 | arc42 | The whole architecture, in 12 standard sections | [02-arc42](02-arc42/README.md) |
| 3 | C4 model | Architecture diagrams: context, containers, components, code | [03-c4-model](03-c4-model/README.md) |
| 4 | ADR (MADR) | Why each significant technical decision was made | [04-adr](04-adr/README.md) |
| 5 | RTM | Requirement, design, code and test, and the gaps | [05-rtm](05-rtm/README.md) |

## Where to start

| You are... | Read |
|------------|------|
| New to the project | [arc42 §1 Introduction](02-arc42/01-introduction-and-goals.md), then [C4 Level 1](03-c4-model/01-system-context.md) and [Level 2](03-c4-model/02-container.md) |
| About to change the code | [Docs as Code guide](01-docs-as-code/README.md) and [ADR index](04-adr/README.md) |
| Reviewing or testing | [Traceability matrix](05-rtm/README.md) |
| Previewing or rendering the video | [arc42 §7 Deployment view](02-arc42/07-deployment-view.md) |

## Other documentation

These files were already in the repository's own `docs/` folder. They are not part of the five pillars and were not changed.

- [README.md](../README.md): project overview, how to preview and render the video, and the scene list.
- [PROGRESS.md](../PROGRESS.md): production log, written in Bangla: decisions, subtitle corrections and the scene list.
- [docs/preview.jpg](../docs/preview.jpg): preview image used in the project README.
- [docs/scenes.jpg](../docs/scenes.jpg): scene collage used in the project README.

## Status

| Generated | Commit | Scope |
|-----------|--------|-------|
| 2026-12-06 | `eb85278` | whole repository |
