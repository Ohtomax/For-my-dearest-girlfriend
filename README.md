# A Little Universe of Us

A phone-friendly anniversary scrapbook made with React, TypeScript and Vite. Everything runs in the browser. No account or backend is needed.

## Try the story

Use Node.js 24 and npm. Run `npm ci` once, then `npm run dev` and open the local address printed by Vite.

1. Enter **October 21, 2026** to unlock the story.
2. Open the gift, tap Next and drag one puzzle tile onto another. Tapping two tiles or selecting them with Enter or Space also works. Check marks show correct positions.
3. After the puzzle, tap the Polaroids to read their notes. The envelope opens the letter. The second button takes you through the quiz, flowers, counter and extra notes.
4. Use Chapters to revisit scenes. Choose **Replay our story** after the final photo to clear progress before handing over the same device.

## Make it yours

- Edit [src/content.ts](src/content.ts). The unlock date and counter share `story.start` (YYYY-MM-DD). Keep `hint` in sync if you change it. Set `name`, `kiss`, the letter paragraphs, `signature` and `ending`. The greeting already includes “Dear”.
- Personalize the six memory captions and notes, quiz, flower messages and envelopes in the same file. Keep the photo filenames unchanged.
- Replace the nine JPEGs following the [photo guide](public/photos/README.md). Refresh to see replacements. The puzzle uses a centered square crop. Missing pictures show a heart or a numbered puzzle.
- The local sample JPEGs and personal replacements are ignored by Git, so a fresh clone needs its own pictures. The decorative moon postcard in `src` is separate.
- This date is a playful surprise. Anyone who can access the files can read the letter and view the pictures. Vite copies **everything** under `public/` into the build, including ignored files. Keep only the intended images there and remove location metadata.
- This browser remembers your chapter, unlocked scenes, puzzle and ending. Private browsing or clearing site data may reset progress. The counter counts from local midnight on the selected date.

## Checks

Run `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`. Use `npm run preview` to check the built files locally. Rebuild after changing photos or text.
