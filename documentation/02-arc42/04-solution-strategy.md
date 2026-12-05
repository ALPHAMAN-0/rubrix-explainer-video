# 4. Solution strategy

This section gives the main technical approach, and how each quality goal from §1 is met.

| Goal or problem | Approach | Decision |
|-----------------|----------|----------|
| Build the video from source so it can be re-rendered and edited (FR-01, FR-09) | One Remotion composition, `Explainer`, written in React and TypeScript | [ADR-0002](../04-adr/0002-use-remotion-react-for-the-video.md) |
| Keep animations and captions on the spoken word (FR-02, FR-03) | Word timings in `src/timing.json`, looked up by `cue()` in `src/motion.ts` | [ADR-0003](../04-adr/0003-sync-animation-to-voice-with-word-timings.md) |
| Show Bengali text correctly and offline (NFR-02, NFR-03) | woff2 fonts bundled in `public/fonts/` and loaded before render; captions chunked by grapheme cluster | [ADR-0004](../04-adr/0004-bundle-fonts-for-offline-rendering.md) |
| Make visuals without stock media (FR-04) | SVG characters and props drawn by React components in `src/art/kit.tsx` | [ADR-0005](../04-adr/0005-draw-illustrations-as-svg-in-code.md) |
| Repeatable output (quality goal 1, NFR-01) | Seeded hash for all "random" placement; no clock or network input | Not a separate ADR (inferred from code) |
| Easy edits (quality goal 3, NFR-07) | Colours, ratio and fps in `src/theme.ts` and `src/config.ts`; timing in `src/timing.json`; each scene in its own file | Not a separate ADR (inferred from code) |
| Decomposition | One composition split into `Video`, three scene parts and shared modules | [§5 Building block view](05-building-block-view.md) |
| Deployment | Local render with npm; the MP4 is attached to a GitHub release by hand | [§7 Deployment view](07-deployment-view.md) |

Each approach is traced to requirements in the [RTM](../05-rtm/README.md).

**Evidence:** `package.json`, `src/Root.tsx`, `src/motion.ts`, `src/fonts.ts`, `src/art/kit.tsx`, `src/theme.ts`, `src/config.ts`, `README.md`
