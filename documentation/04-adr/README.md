# Architecture Decision Records

This folder records the significant technical decisions of the Rubrix Explainer Video project in the [MADR](https://adr.github.io/madr/) format: one file per decision, numbered, never deleted.

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [0001](0001-use-markdown-architectural-decision-records.md) | Use Markdown Architectural Decision Records | accepted | 2026-12-06 |
| [0002](0002-use-remotion-react-for-the-video.md) | Use Remotion with React and TypeScript to build the video | accepted | 2026-12-05 |
| [0003](0003-sync-animation-to-voice-with-word-timings.md) | Sync animation to the voice-over with word timings | accepted | 2026-12-05 |
| [0004](0004-bundle-fonts-for-offline-rendering.md) | Bundle fonts in the repository for offline rendering | accepted | 2026-12-05 |
| [0005](0005-draw-illustrations-as-svg-in-code.md) | Draw illustrations as SVG in code | accepted | 2026-12-05 |

ADRs 0002 to 0005 were backfilled from the code. Their date is the first git commit that holds the decision (`eb85278`, 2026-12-05). See each ADR's More Information section.

## Adding a decision

1. Copy [template.md](template.md) to the next free number: `NNNN-short-title.md`.
2. Fill it in with `status: proposed` and include it in the same commit (or pull request) as the code change.
3. Set `status: accepted` once the change is in `main`, and add a row to this table and to [arc42 §9](../02-arc42/09-architecture-decisions.md).
4. To change an accepted decision, write a new ADR and set the old one to `superseded by ADR-NNNN`. Do not edit the old ADR's content.
