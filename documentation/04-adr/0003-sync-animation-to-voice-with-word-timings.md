---
status: accepted
date: 2026-12-05
decision-makers: project maintainers
---

# Sync animation to the voice-over with word timings

## Context and Problem Statement

The narration is about 161 seconds of Bengali speech. Animations and captions must land on the word being spoken, not on frame numbers that were typed in by hand. How should the code find out when each word is spoken?

## Decision Drivers

* Animations start on the spoken word (README, "Voice-synced animation").
* Captions highlight each word as it is spoken.
* Editing the text should not mean re-counting frames by hand.

## Considered Options

* Word-level timings in `src/timing.json`, looked up by `cue()` in `src/motion.ts`
* Hard-coded frame numbers in each scene (inferred)
* Automatic speech recognition on the audio (inferred)

## Decision Outcome

Chosen option: "Word-level timings in `src/timing.json`", because scenes can ask for a word's time by its text, the captions read the same list, and the timing is plain data that can be edited.

### Consequences

* Good, because scenes call `cue("word")` instead of using frame numbers (`src/motion.ts`).
* Good, because the caption component reads the same word list (`src/components/Caption.tsx`).
* Bad, because `timing.json` must be regenerated when the voice-over changes. The repository has no script for that step, and `PROGRESS.md` records that the timings were made from the subtitle file plus a silence map.
* Bad, because `cue()` throws an error when a word is not found, so a text change can stop a render.

### Confirmation

Scenes import `cue` from `src/motion.ts`. The word list is imported only from `src/timing.json` (by `src/motion.ts` and `src/Root.tsx`). A missing word throws `cue not found`, which is visible in Studio or in the render log.

## Pros and Cons of the Options

### Hard-coded frame numbers in each scene (inferred)

* Good, because there is no lookup at all (inferred).
* Bad, because every change to the voice-over moves many frame numbers by hand (inferred).

### Automatic speech recognition on the audio (inferred)

* Good, because no manual alignment is needed (inferred).
* Bad, because `PROGRESS.md` records that the speech-recognition model could not be downloaded in the production environment, so the team used the subtitle file instead.

## More Information

Backfilled on 2026-12-06 from the code. Evidence: `src/motion.ts`, `src/timing.json`, `src/Root.tsx`, `src/components/Caption.tsx`, `src/corrections.json`, `PROGRESS.md` (section 2, written in Bangla). The original reasoning was not recorded; points marked (inferred) are reconstructed.

See also: [ADR index](README.md), [arc42 §6 Runtime view](../02-arc42/06-runtime-view.md).
