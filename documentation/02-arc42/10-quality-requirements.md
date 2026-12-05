# 10. Quality requirements

This section ranks the quality goals from §1 and turns them into measurable scenarios. The requirement IDs point to the [RTM](../05-rtm/README.md#non-functional-requirements).

## Quality tree

```mermaid
flowchart LR
    Q["Quality"] --> FS["Functional suitability"]
    Q --> R["Reliability"]
    Q --> U["Usability"]
    Q --> M["Maintainability"]
    Q --> P["Portability"]
    FS --> QS05["QS-05 Scene plays on the spoken word"]
    R --> QS01["QS-01 Same frames on every render"]
    U --> QS02["QS-02 Captions readable in Bengali"]
    M --> QS03["QS-03 Colour change in one file"]
    P --> QS04["QS-04 Renders offline"]
```

Functional suitability is listed first in the tree because it is what the video is for. The four goals in §1 are the ISO 25010 characteristics of reliability, usability, maintainability and portability.

## Quality scenarios

| ID | Quality | Scenario | Measure | Related requirement |
|----|---------|----------|---------|---------------------|
| QS-01 | Reliability | A maintainer renders the same source twice. The frames are identical, because the "random" placement uses a seeded hash. | Target not defined | NFR-01 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| QS-02 | Usability | A viewer reads the captions. Each caption shows at most 3 words, or 24 grapheme clusters, and the spoken word is highlighted. | 3 words; 24 grapheme clusters (`src/components/Caption.tsx`) | NFR-03 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| QS-03 | Maintainability | A maintainer changes the accent colour. The change is made in one file, and every scene follows it. | One file (`src/theme.ts`) | NFR-07 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| QS-04 | Portability | A maintainer renders on a machine with no network. The fonts load from `public/fonts/`. | Target not defined (the README states the offline claim) | NFR-02 ([RTM](../05-rtm/README.md#non-functional-requirements)) |
| QS-05 | Functional suitability | A scene shows an animation at a spoken word. The cue starts 0.08 s before the word is spoken. | Default lead 0.08 s (`src/motion.ts`) | FR-02 ([RTM](../05-rtm/README.md#functional-requirements)) |

**Evidence:** `src/motion.ts`, `src/components/Caption.tsx`, `src/theme.ts`, `src/fonts.ts`, `src/Root.tsx`, `README.md`
