# A Little Universe of Us

**Status** — Proposed for approval. The repository starts empty. This is a mobile-first, frontend-only gift for one recipient, designed for a five-to-ten-minute first visit.

## Story

| Chapter | Interaction and completion |
| --- | --- |
| 1. The secret date | Ask “When did our love story begin?” Offer labeled month, day and year controls. Reject impossible dates. Give gentle Taglish feedback for wrong guesses and a hint after three. Only the matching date opens the gift scene. |
| 2. A gift for you | Tap a ribboned box to unwrap it and reveal the kiss photo with “If I could kiss you through the screen, I would.” Show Next after the reveal. |
| 3. You complete me | Shuffle nine tiles from one square picture. Drag one tile onto another to swap, or select two by tap or keyboard. Offer a full-photo preview. Completing the picture removes the seams and reveals Continue. |
| 4. Our memories | Reveal six captioned Polaroids in order, one per second. Tap one to enlarge it and read its note. Offer Show all immediately. The last photo reveals a sealed message labeled “A letter for you.” Opening it leads directly to chapter 9. A second choice starts chapter 5. |
| 5. Just us | Three editable quiz questions with playful responses. Every answer lets her continue. |
| 6. Little things | Tap five flowers to bloom and read a reason she is loved. Allow rereading and continuing at any time. |
| 7. Our time | Show years, months, days and a ticking clock since local midnight on the configured date. Use calendar anniversaries, clamping to the last valid day of shorter months. |
| 8. Open when… | Six reusable notes for missing you, sadness, frustration, sleeplessness, encouragement and feeling loved. Continue to the sealed letter whenever ready. |
| 9. My letter | Open the envelope once, including when tapped from the gallery. Display the full, scrollable, signed letter immediately. A button at the end leads to the last question. |
| 10. One last question | Ask “Would you choose me all over again?” Yes reveals the final photo and a heart celebration. “Let me think” offers a kind response and time to decide. Offer links to revisit unlocked memories, extras and the letter, or replay from the date. |

The direct route preserves the original surprise. Chapters 5–8 are optional, accessible again from the ending. No timers force her past a picture or paragraph.

## Presentation and content

- Use a warm ivory scrapbook with burgundy ink, rose accents, paper texture, handwritten captions, ribbon and small gold stars. Keep body text readable with system fonts. Use CSS for original decorations and transitions.
- Support screens from 320 CSS pixels wide, 44-pixel minimum touch targets, safe-area padding, keyboard access, visible focus and reduced motion. Keep scrolling available outside the puzzle. Enlarged photos and notes close by button or Escape and restore focus.
- Keep names, date, hint, captions, quiz, reasons, notes, letter and signature in `src/content.ts`. Use clearly documented sample content and the demo date `2024-02-14` until personalized. Render text as plain text. No real relationship details are assumed.
- Use the nine fixed JPEG names in the [photo guide](../public/photos/README.md). Supply labeled, replaceable sample images without people. Preserve any pictures already supplied. A missing image gets a local fallback. The puzzle fallback must still have nine distinguishable regions. Load later pictures on demand.

## Boundaries and state

- Use React, TypeScript, Vite and CSS. Use Pointer Events for dragging. No backend, remote assets, analytics, audio, credentials or deployment.
- Store only versioned progress in localStorage. Resume the last chapter and retain unlocked chapters and tile order. Ignore invalid saves and keep working in memory if storage is unavailable. Replay clears only this story's progress. Never persist guesses.
- The date is a playful gate. Bundled text and photos can be inspected by anyone with access. Keep personal JPEGs out of Git by default. Exclude publishing and personal media collection from this work.
