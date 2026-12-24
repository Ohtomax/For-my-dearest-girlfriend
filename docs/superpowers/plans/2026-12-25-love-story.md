# A Little Universe of Us Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal** — Build a phone-friendly anniversary surprise with replaceable photos and a direct path to the letter.

**Architecture** — A single React app owns chapter transitions. Pure functions handle dates, tile swaps and saved progress. Each scene reads editable content from one typed file.

**Tech Stack** — Vite, React, strict TypeScript, CSS, Pointer Events, localStorage, ESLint and Node's test runner. Use npm with the available Node 24 runtime.

**Spec** — [Story and acceptance criteria](../../SPEC.md) · [Photo slots](../../../public/photos/README.md)

## Global Constraints

- Start implementation only after approval. No application code in the specification phase.
- No backend, remote assets, analytics, audio, credentials or deployment.
- Minimum width 320 CSS pixels, minimum target size 44 CSS pixels. Support keyboard and reduced motion throughout.
- Preserve existing photos and use only sample content for testing. No automatic commits or pushes.

## Review Focus

1. A canceled drag or release outside the puzzle leaves the board intact.
2. Unavailable storage or a damaged save cannot block the story.
3. A missing puzzle photo still produces a solvable board.
4. A leap-day start and short months must produce calendar-correct elapsed time.
5. A long letter and enlarged photos must fit a small screen with a reachable exit.

---

For each task, add its checks first, observe the expected failure, then implement and rerun. Run unit checks with `npm test` and interaction checks against `npm run dev`. Record results before marking a task complete.

### Task 1: App shell and photos

**Files** — `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js`, `.gitignore`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/styles.css`, `src/content.ts`, `src/Photo.tsx`, `public/photos/`, `tests/content.test.ts`.

- [x] Set up npm checks for lint, typecheck, build and unit tests. Assert nine distinct JPEG paths in guide order and six memory captions.
- [x] Create the responsive scrapbook shell and typed content, including the demo date, captions, notes and signature. Give Photo a slot ID and alt text. Resolve paths relative to the app base.
- [x] Ignore local photos in Git. Place labeled sample JPEGs in empty slots only. Check that a same-name replacement displays after refresh and a missing file shows a local fallback.

### Task 2: Date, gift and progress

**Files** — `src/dates.ts`, `src/progress.ts`, `src/Opening.tsx`, `src/App.tsx`, `tests/dates.test.ts`, `tests/progress.test.ts`.

- [x] Test exact date matching, invalid days, the third miss, corrupted saves, disabled storage and replay preserving unrelated keys.
- [x] Implement date comparison using calendar fields. Define a versioned progress record containing the current chapter, unlocked chapters and optional tile order. Validate reads and tolerate failed writes.
- [x] Wire the opening scenes into App. Verify a wrong guess stays on the date, a correct guess reveals the box, one tap reveals the kiss, and Next opens the puzzle.

### Task 3: Touch puzzle

**Files** — `src/puzzle.ts`, `src/Puzzle.tsx`, `src/styles.css`, `src/App.tsx`, `tests/puzzle.test.ts`.

- [x] Test that a new board contains 0–8 exactly once and starts unsolved. Check swap, invalid drop, saved board validation and completion in ascending order.
- [x] Render nine buttons using one image crop. Handle pointer capture, cancellation and release coordinates. Use the same swap operation for keyboard and tap pairs. Suppress duplicate click swaps after dragging.
- [x] Verify preview, off-board release, interrupted drag, reload and a full solve on a touch viewport. Repeat with a missing photo using a numbered fallback. Only a solved board enables Continue.

### Task 4: Gallery, letter and finale

**Files** — `src/Memories.tsx`, `src/Letter.tsx`, `src/Dialog.tsx`, `src/App.tsx`, `src/styles.css`, `tests/progress.test.ts`.

- [x] Test the direct chapter path 4 → 9 → 10 and replay back to 1. Confirm locked scenes cannot be selected from the opening.
- [x] Add the timed gallery, Show all, accessible photo dialog, single-tap envelope, signed letter and two finale choices. Cancel gallery timers on exit. Show all immediately with reduced motion.
- [x] At 320 × 568 verify the sixth photo, Escape and focus return, a multi-screen letter, both replies, final image and replay. Confirm no horizontal scrolling.

### Task 5: Optional chapters

**Files** — `src/Extras.tsx`, `src/dates.ts`, `src/App.tsx`, `src/styles.css`, `tests/dates.test.ts`, `tests/progress.test.ts`.

- [x] Test 4 → 5 → 6 → 7 → 8 → 9, access from the ending, Jan 31 to Feb 28 in 2025 and Feb 29, 2024 to Feb 28, 2025.
- [x] Add three quiz questions, five flowers, a calendar counter refreshed every second and six reusable notes. Stop ticking when the counter unmounts.
- [x] Verify every quiz answer can advance, flowers and notes reopen, and the gallery still offers the direct letter path.

### Task 6: Acceptance and handoff

**Files** — `README.md`, `public/photos/README.md`, this checklist.

- [x] Document local setup, demo date, replacement steps, privacy limits and how to edit the letter. Verify guide filenames against the app.
- [x] Run `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`. Require zero errors.
- [x] Exercise both paths in a production preview at 320 and 390 pixels wide. Check touch, keyboard, reduced motion, refresh, replay and absence of third-party requests. Record browsers used and any real-device gaps.
- [x] Inspect Git status for unintended files and verify personal images are ignored before handoff.

## Verification on December 25, 2026

- All 11 Node tests passed. ESLint, TypeScript and the production build passed.
- Chromium with touch emulation at 320 × 568 and 390 × 844 covered the direct and optional paths, drag, cancel, tap, keyboard, preview, photo notes, focus restoration, reload, missing pictures and replay. The smaller viewport used reduced motion. No third-party requests were observed.
- A second review reproduced a four-pixel slip across the board edge after a previous selection. The regression check passed after validating the release target even below the drag threshold.
- The artwork and type are local. Personal photos are Git-ignored. A physical phone and mobile Safari were not tested.
