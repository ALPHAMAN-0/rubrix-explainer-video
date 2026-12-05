# 1. Introduction and goals

This section says what the explainer video is, what it must do, and which qualities matter most to the people who read and change it.

## Requirements overview

The repository builds one animated explainer video. It is about 2 minutes 42 seconds long, in Bengali, and it explains the Rubrix Smart Script Grader, an external tool for marking handwritten exam scripts. The project is a worked example of a data-driven, voice-synced video made with Remotion. Its key features are:

- Renders a 1920 × 1080, 30 fps MP4 with H.264 video and AAC audio from source (FR-01).
- Keeps animations in step with the Bengali voice-over through word timings (FR-02).
- Burns in captions that highlight each word as it is spoken (FR-03).
- Plays 19 scene components in three parts, from the problem to the closing card (FR-04).
- Shows a six-step tab bar during the solution section (FR-05).
- Lets maintainers preview in Remotion Studio and render with npm scripts (FR-08, FR-09).
- Keeps colours in one theme file and logs each subtitle correction with its reason (FR-10, FR-11).

The full list, with design, code and status for each row, is in the [RTM](../05-rtm/README.md#functional-requirements).

## Quality goals

| Priority | Quality goal | Motivation |
|----------|--------------|------------|
| 1 | Reliability: the same source gives the same frames on every render. NFR-01 ([RTM](../05-rtm/README.md#non-functional-requirements)) | The README says any change is re-rendered from source (inferred: repeatable output is what makes that useful). |
| 2 | Usability: Bengali text and captions are read correctly. NFR-03 ([RTM](../05-rtm/README.md#non-functional-requirements)) | The video is in Bengali with word-by-word captions and conjunct-aware chunking (README). |
| 3 | Maintainability: looks and timing are changed in config and data files, not in scene code. NFR-07 ([RTM](../05-rtm/README.md#non-functional-requirements)) | The README's customising table points to one file per change (inferred from the table). |
| 4 | Portability: rendering works offline. NFR-02 ([RTM](../05-rtm/README.md#non-functional-requirements)) | The README states that rendering works fully offline with bundled fonts. |

## Stakeholders

| Role | Expectation |
|------|-------------|
| Viewer (students, teachers and the general public) | Understands the story and the six-step workflow in Bengali, with captions |
| Maintainer | Edits the story, text, colours or timing, then previews and renders again |
| Developer learning from the project | Can read the code as a worked example of a Remotion video |
| Content owner (credited in the README as the concept, story and voice-over owner) | The story and the narration are presented as intended |
