# A Little Universe of Us

**Status** — Approved for implementation. This is a mobile-first, frontend-only gift for one recipient, designed for a five-to-ten-minute first visit.

## Christmas expansion

The [six-phase plan](superpowers/plans/2026-12-25-universe.md) implements the approved expansion. [Gre’s Christmas copy](CHRISTMAS.md) replaces generic sample wording below. The room opens after the correct date. The gift, main puzzle, six memories, letter and finale remain a continuous route. The room is always available after unlocking. Side activities never require points, payment or microphone access.

Award 5 hearts for the gift, 15 for the main puzzle, 5 per memory and iris, 10 per arcade win or secret. Count unique accomplishments once. Hidden hearts and collections survive refresh. Replay starts a new story and clears its discoveries. Saved progress stays in the same browser only.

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
- Keep names, date, hint, captions, quiz, reasons, notes, letter and signature in `src/content.ts`. Use October 21, 2026 for the unlock date and relationship counter. Render text as plain text.
- Use the nine fixed JPEG names in the [photo guide](../public/photos/README.md). Supply labeled, replaceable sample images without people. Preserve any pictures already supplied. A missing image gets a local fallback. The puzzle fallback must still have nine distinguishable regions. Load later pictures on demand.

## Phone playability

The primary target is Gre’s iPhone 16 Plus in portrait Safari. Design games for the space available with the browser controls visible. Keep the full board and essential play controls in view together. Check the home indicator, Dynamic Island and changing toolbar height on a physical phone.

Every required action must work with one finger in portrait orientation. Keep controls reachable on a 320 × 568 screen, allow normal scrolling outside game surfaces and retain the puzzle order across rotation and reload. Keep the direct route to the letter open after the puzzle. Points, timers and device permissions must never block it.

### Approved additions

| Interaction | Phone controls |
| --- | --- |
| Bedroom and bears | Tap objects or choose them from a labeled list. Tap both bears in sequence to hug. |
| Heart catcher and moving bear | Slide a finger or tap a lane. Include a relaxed mode, pause when interrupted and keep a visible exit. |
| Scratch cards, timeline and hidden surprises | Rub or swipe with one finger. Offer Reveal and Next buttons. No required shaking, simultaneous touches or long presses. |
| Photobooth and voice notes | Use the existing photos. Offer tap-to-place stickers and an image preview. Start audio on a tap and keep the message readable without sound. |

### Verification

See the [phone test report](MOBILE.md) for the expanded app and remaining device checks.

All ten existing chapters passed Playwright’s iPhone 16 Plus profile in WebKit at 430 × 739 CSS pixels and a full-height check at 430 × 932. The puzzle and preview button fit in portrait. Rotating to 814 × 380 and back preserved tile order. Landscape may require vertical scrolling. Chromium passed at the same sizes, including simulated touch dragging. These checks do not replace testing on a physical iPhone.

The existing ten chapters passed touch emulation in Chromium and WebKit at 320 × 568, 360 × 800 and 390 × 844. Checks covered tap-to-swap, rotation, reload, opening notes, reaching the letter and replay. Chromium also passed touch dragging, cancellation and off-board drops. These results cover the existing story only.

Before accepting any new game, repeat the phone checks and test on physical iPhone Safari and Android Chrome. Check play with one thumb, app switching, reduced motion and an interrupted gesture.

## Boundaries and state

- Use React, TypeScript, Vite and CSS. Use Pointer Events for dragging. Use only optional local recordings, user-provided music and opt-in sound effects. Optional camera access is video only, initiated by the user and held in memory. No backend, remote assets, analytics, credentials or deployment.
- Store only versioned progress in localStorage. Resume the last chapter and retain unlocked chapters and tile order. Ignore invalid saves and keep working in memory if storage is unavailable. Replay clears only this story's progress. Never persist guesses.
- The date is a playful gate. Bundled text and photos can be inspected by anyone with access. Keep personal JPEGs out of Git by default. Exclude publishing and transmission of personal media. See the [approved 3D and camera plan](superpowers/plans/2026-12-26-playroom.md).
