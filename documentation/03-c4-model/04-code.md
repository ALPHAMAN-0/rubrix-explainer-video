# C4 Level 4: Code

Not applicable: the project has no domain model, database or ORM, and no entities that are stored or related to each other. The only data shape the code reads is the word timing record in `src/motion.ts` (`{ w, s, e, cue }`, one per spoken word), which is loaded from `src/timing.json` and never written by the code.

**Evidence:** `src/motion.ts`, `src/timing.json`, `src/components/Caption.tsx`
