# Rubrix Smart Script Grader: Explainer Video

A 2 minute 42 second animated explainer video, in Bengali (Bangla), for **Rubrix Smart Script Grader**, Team Rubrix's AI-assisted tool for grading handwritten exam scripts. The whole video is built in code with [Remotion](https://www.remotion.dev/), React and TypeScript: every scene, character, chart and caption is drawn and animated programmatically and kept in sync with a recorded voice-over.

[![Rubrix Smart Script Grader explainer video preview](docs/preview.jpg)](https://github.com/ALPHAMAN-0/rubrix-explainer-video/releases/latest)

**▶ Watch / download the video:** [rubrix-explainer-1080p.mp4](https://github.com/ALPHAMAN-0/rubrix-explainer-video/releases/download/v1.0.0/rubrix-explainer-1080p.mp4) (1920×1080, 30 fps, H.264 + AAC, 2:42, about 32 MB) · [Release page](https://github.com/ALPHAMAN-0/rubrix-explainer-video/releases/latest)

---

## What this repository is for

This repo holds the **source code of the video**, not the Rubrix grading software itself. Use it to:

- **Watch** the explainer (see the release link above).
- **Re-render** the video yourself in full HD from source.
- **Edit** the story, the colours, the captions or the timing, and render a new version.
- **Learn from it** as a worked example of a data-driven, voice-synced explainer video made with Remotion, with correct Bengali text shaping and word-by-word captions.

## The story the video tells

The video follows two characters: **Raheela Madam**, a Bangla teacher, and **Tanvir**, her student.

1. **The problem.** After the SSC 2026 results, 56,259 candidates had their marks changed on re-scrutiny, with the same scripts. Students get "3.5 out of 5" with only a red mark and no reason.
2. **The human cost.** At 11:30 pm Raheela Madam still has 200 scripts to mark, with results due the day after tomorrow. At 2 am, tired, she gives Tanvir a 6 for an answer she marked 8 earlier that evening. Tanvir only ever sees the number, so he repeats the same mistake in the next exam.
3. **The scale.** This is not one story. It is the story of thousands of teachers and hundreds of thousands of students: time is lost, marks are inconsistent, and nobody learns from their mistakes.
4. **The solution: Rubrix Smart Script Grader**, shown as a six-step pipeline (below).
5. **The outcome.** Tanvir gets the reason behind every mark in Bangla, sees his weak topics, gets practice built from the points he lost, and improves. Raheela Madam goes to bed on time.
6. **The mission.** Team Rubrix's three goals: save teachers' time, make marking consistent, and tell every student where and why they fell behind. This ties to UN **SDG 4 (Quality Education)**, targets **4.1** and **4.c**.

## How Rubrix works (as explained in the video)

```mermaid
flowchart LR
    A["1 · Prepare<br/>Teacher sets question,<br/>model answer and rubric"] --> B["2 · Upload<br/>Phone photo or<br/>scanned PDF"]
    B --> C["3 · Clean<br/>OpenCV straightens<br/>pages, removes shadows"]
    C --> D["4 · Read<br/>TrOCR-based model reads<br/>Bangla and English handwriting"]
    D --> E["5 · Evaluate<br/>Multilingual embeddings + LLM<br/>match the answer to each rubric point"]
    E --> F["6 · Approve<br/>Teacher reviews, approves<br/>or changes each mark"]
    F --> G["Student gets marks,<br/>reasons, weak topics<br/>and practice"]
```

Key ideas the video highlights:

- **Unclear words are flagged** during handwriting recognition, so the teacher checks those first.
- **Meaning-based matching**: because answers are compared to rubric points by meaning, a correct answer written in another language still earns marks.
- **Every mark comes with a reason.** Example from the video: Newton's second law, where `F = ma` gets full marks but half a mark is taken off because the unit (Newton) is missing, and that reason is written down.
- **The teacher decides, not the AI.** No result reaches a student without the teacher's approval. *AI suggests, the teacher decides, and students learn.*

![Scenes from the video](docs/scenes.jpg)

## Video specs

| Property | Value |
|---|---|
| Language | Bengali (Bangla) voice-over and on-screen text, English technical terms |
| Resolution | 1920 × 1080 (16:9) |
| Frame rate | 30 fps |
| Duration | 162.2 s (161.15 s of voice + 1 s end hold), 4,865 frames |
| Codec | H.264 (CRF 18, yuv420p) with AAC audio |
| Captions | Burned in, highlighted word by word in sync with the voice |
| Colour theme | Navy `#0E1628` background with Amber `#F5B53D` highlights |
| Fonts | Hind Siliguri (Bangla), Plus Jakarta Sans (Latin labels) |

## Tech stack

- **[Remotion 4](https://www.remotion.dev/)**: renders React components to video frame by frame
- **React 19** and **TypeScript 5**
- **SVG** for every illustration (people, scripts, laptop, phone, clock, charts and so on); no stock images or video clips
- **@remotion/paths** for animated arrows and flow lines
- Locally bundled **woff2 fonts**, so rendering works fully offline

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- npm (or pnpm; both lock files are included)
- On the first render Remotion downloads a headless Chrome build automatically.

### Install

```bash
git clone https://github.com/ALPHAMAN-0/rubrix-explainer-video.git
cd rubrix-explainer-video
npm install        # or: pnpm install
```

### Preview in Remotion Studio

```bash
npm run dev
```

This opens Remotion Studio in your browser. Pick the **`Explainer`** composition to scrub through the timeline, play it with audio and see your edits live.

### Render the video

```bash
npm run render     # writes out/video.mp4 (1080p H.264 + AAC)
npm run still      # writes a single frame to out/still.png
```

The `out/` folder is ignored by git. The published video lives on the [Releases page](https://github.com/ALPHAMAN-0/rubrix-explainer-video/releases).

## Project structure

```text
.
├── input/
│   ├── Version1_ben.original.srt   # Subtitles as first transcribed (kept read-only)
│   └── Version1_ben.corrected.srt  # Subtitles after spelling and number fixes
├── public/
│   ├── voice.mp3                   # Bengali voice-over (161.15 s)
│   └── fonts/                      # Hind Siliguri + Plus Jakarta Sans (woff2)
├── src/
│   ├── index.ts                    # Remotion entry point
│   ├── Root.tsx                    # Registers the "Explainer" composition
│   ├── Video.tsx                   # Layers background, scenes, step tabs, captions and audio
│   ├── config.ts                   # Aspect ratio, FPS, end hold
│   ├── layout.ts                   # Safe zones and sizes for 16:9 and 9:16
│   ├── theme.ts                    # Colour palette (role based)
│   ├── fonts.ts                    # Loads the local fonts before rendering
│   ├── motion.ts                   # Springs, easing, and cue() to sync with spoken words
│   ├── timing.json                 # Word-level timestamps of the voice-over
│   ├── corrections.json            # Log of every subtitle correction and why
│   ├── components/
│   │   ├── ui.tsx                  # Scene, Pop, Card, Chip, Beam, FlowDots, TabBar, …
│   │   └── Caption.tsx             # Word-by-word highlighted captions
│   ├── art/
│   │   └── kit.tsx                 # SVG illustration kit: Person, Khata (script), Clock, Laptop, Phone, Scanner, Lock, …
│   └── scenes/
│       ├── partA.tsx               # S01–S06  the problem and the story (0–47 s)
│       ├── partB.tsx               # S07–S13  the scale and the six-step solution (47–110 s)
│       └── partC.tsx               # S14–S19  the outcome, team goals, SDG 4, thanks (110 s–end)
├── docs/                           # Images used in this README
├── PROGRESS.md                     # Production log (in Bangla): decisions and scene list
└── package.json
```

## How it works under the hood

- **Voice-synced animation.** `src/timing.json` stores the start and end time of every spoken word. Scenes call `cue("word")` from `src/motion.ts` to look up when a word is spoken, so animations land exactly on the narration instead of on hard-coded frame numbers.
- **Captions.** `Caption.tsx` groups the words into short chunks (at most 3 words or 24 grapheme clusters, split at pauses and punctuation) and highlights each word as it is spoken. It counts Bengali grapheme clusters with `Intl.Segmenter`, so conjunct letters are never split.
- **Deterministic rendering.** Any "randomness" (crowd placement, scribbles) comes from a seeded hash, so every render is identical frame for frame.
- **Night mode.** The background darkens automatically during the late-night scenes.
- **Step tabs.** A tab bar tracks the six pipeline steps (Prepare → Upload → Clean → Read → Evaluate → Approve) while the solution is explained.

## Scene list

| # | Time (s) | Scene |
|---|---|---|
| S01 | 0–13.3 | Pile of scripts, SSC 2026, re-scrutiny counter 56,259, the same script with a changed mark |
| S02 | 13.3–20.5 | A student holds a script: 3.5 out of 5, the missing 1.5 marks fly away, red mark, empty "reason" box |
| S03 | 20.5–24.8 | School building, Raheela Madam introduced as the Bangla teacher |
| S04 | 24.8–32.6 | Night: clock at 11:30, 200 scripts, deadline calendar; 2 am, Tanvir's script opens |
| S05 | 32.6–41.8 | Same answer, different marks: evening → 8, tired → 6; Tanvir sees only a red number |
| S06 | 41.8–46.8 | Question bubble; the same mistake repeats in the next exam |
| S07 | 46.8–58.5 | Zoom out to thousands of teachers and students; three problems; product reveal |
| S08 | 58.5–69.8 | Steps 1–2: teacher sets up the rubric; phone camera and scanner upload |
| S09 | 69.8–78.6 | Steps 3–4: OpenCV straightens the page; handwriting becomes text with TrOCR |
| S10 | 78.6–86.2 | Unclear words are flagged for the teacher |
| S11 | 86.2–97.3 | Step 5: embedding space matches answer to rubric points, any language; marks + reasons |
| S12 | 97.3–109.6 | Newton's second law example: formula correct, unit missing, −0.5 with a reason |
| S13 | 109.6–121.8 | Step 6: teacher sees script and suggestion side by side; one-tap approve; approval gate |
| S14 | 121.8–138.5 | Tanvir's phone: reasons, weak topics, practice; marks go up; Raheela sleeps on time |
| S15 | 138.5–148.7 | Team Rubrix: the three problems from S07 become three goals, now ticked |
| S16 | 148.7–162.1 | SDG 4 card (4.1, 4.c); AI → teacher → student; thank you |

## Customising the video

| What you want to change | Where |
|---|---|
| Colours | `src/theme.ts` |
| Story, visuals or animation of a scene | `src/scenes/partA.tsx`, `partB.tsx`, `partC.tsx` |
| Illustrations (characters, props) | `src/art/kit.tsx` |
| Caption style or chunking | `src/components/Caption.tsx` |
| Step names in the tab bar | `src/Video.tsx` |
| New voice-over | Replace `public/voice.mp3` and regenerate `src/timing.json` (word timings) for the new audio |
| Aspect ratio | `RATIO` in `src/config.ts`. 9:16 layout zones exist in `src/layout.ts`, but the scene coordinates are designed for 16:9 and would need rearranging. |

## Credits

- **Concept, story and voice-over:** Team Rubrix
- **Video framework:** [Remotion](https://www.remotion.dev/). Remotion has its own license: it is free for individuals and small teams, and larger companies need a company license. See [remotion.dev/license](https://www.remotion.dev/license).
- **Fonts:** [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri) and [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), both under the SIL Open Font License 1.1, bundled via [Fontsource](https://fontsource.org/).
- **Statistic:** the 56,259 re-scrutiny figure for SSC 2026 is quoted from the script's narration.

---

*Made for quality education (SDG 4): AI suggests, the teacher decides, students learn.*
