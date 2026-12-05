# 12. Glossary

| Term | Definition |
|------|------------|
| ADR | Architecture decision record: a short file that records one significant decision, its options and its reasons. |
| arc42 | A standard template of 12 sections for describing a software architecture. |
| Caption chunk | A group of up to 3 words, or 24 grapheme clusters, shown on screen together. Built by `Caption.tsx`. |
| C4 model | A set of architecture diagrams at four zoom levels: context, container, component and code, with a deployment view. |
| `cue()` | The function in `src/motion.ts` that returns the time at which a word is spoken, minus a short lead. |
| Composition | A Remotion video definition with an id, a component, a size, an fps and a duration. This project has one, `Explainer`. |
| End hold | The one-second pause after the voice-over, added to the duration (`HOLD_SEC` in `src/config.ts`). |
| Explainer | The animated video that this project renders. |
| Grapheme cluster | What a reader sees as one character. A Bengali conjunct can be made of several code points. |
| Headless Chrome | A browser without a window. Remotion uses it to draw each frame. |
| MADR | Markdown Architectural Decision Records, the template used by the files in `04-adr/`. |
| MP4 | The video file the renderer writes (`out/video.mp4`) and that is published on GitHub Releases. |
| RATIO | The switch in `src/config.ts` that picks the 16:9 or 9:16 layout. |
| Remotion | A React framework for making videos from code. |
| RTM | Requirements traceability matrix: a table that links each requirement to its design, code, tests and status. |
| Rubrix Smart Script Grader | The external exam-marking tool that the video describes. Its code is not in this repository. |
| Scene | One timed block of the video, named S01 to S19, with a start and an end time. |
| SDG 4 | United Nations Sustainable Development Goal 4, quality education. The video's closing message refers to it. |
| SRT | A subtitle file format with numbered cues and time codes. The two files in `input/` are SRT files. |
| Tab bar | The six-step indicator shown during the solution section: Prepare, Upload, Clean, Read, Evaluate and Approve. |
| Voice-over | The Bengali narration, stored as `public/voice.mp3` (161.15 s). |
| Word timing | The start time, end time and text of one spoken word, stored in `src/timing.json`. |
