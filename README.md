# A Little Universe of Us

A phone-first Christmas gift for Gre from Wesly. The React and TypeScript app runs entirely in the browser. It uses local artwork, optional recordings and no accounts or backend.

## Start here

1. Use Node.js 24 and npm. Run `npm ci` once and `npm run dev`. Open the local address Vite prints on this computer.
2. Enter **October 21, 2026**. In Babi’s room, tap **Open your gift**, unwrap it and tap Next. Drag a tile onto another or tap two pieces to swap them. Check marks show correct positions.
3. Tap a Polaroid to open its note. After all six appear, open **A letter for you** directly or take the quiz, flowers, counter and notes route.
4. After the last question, watch the Christmas scene or choose **Open last gift** immediately. Replay resets this story, including hearts, purchases and saved notes. If you want to keep the current progress, test with a separate browser profile instead.

## Personalize

Follow [Wesly’s replacement checklist](docs/MEDIA.md). Use the existing names in [public/photos](public/photos/README.md) for nine JPEGs. Add optional voice notes and music in [src/recordings](src/recordings/README.md). Restart the local server after adding media and refresh. Rebuild any existing production preview.

The pictures and recordings are local, Git-ignored files. A fresh clone needs its own copies. Missing photos have fallbacks, including numbered puzzle tiles. Missing recordings hide their controls. The date is a playful surprise. Anyone who can access the built files can view the photos, audio and letter. All files under public are copied during a build.

Edit [src/content.ts](src/content.ts) for the date, hint, names, letter, captions, quiz and notes. Each quiz’s first choice matches the reveal. Edit [src/messages.ts](src/messages.ts) for the 100 jar notes. Keep their order to preserve previously saved note IDs.

## Explore

- **Room** returns to the bedroom without resetting the main puzzle. Use **Explore room** for a labeled list. The window opens a constellation, the diary has six pages, and the tree holds scratch cards.
- Tap both bears in sequence for a hug. Try the title seven times or the Extra long hug button. Look for 21 small outline hearts and visit Collection for hints.
- **Arcade** includes two 21-point games, memory matching, 3×3 and 4×4 bonus puzzles, and an iris garden. Relaxed mode removes time pressure. Closing an arcade game ends that round.
- **Shop** spends virtual hearts once per item. **Collection** shows gifts, badges and saved notes. No game or purchase is required to read the letter after the story puzzle.
- **Photobooth** uses the latest three photo selections. Pick a layout, write a caption, place stickers, tap Save strip and then Download PNG.
- **Chapters** contains the sound controls. Music is available only if you add a track. Starting a voice note pauses music. Resume music manually.
- Progress is local to this browser and origin. Private browsing or clearing site data can reset it. The local preview address only opens on the computer running it.

## Checks

Run `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`. Run `npm run preview` to inspect the build. See [phone checks](docs/MOBILE.md) and [six-phase implementation plan](docs/superpowers/plans/2026-12-25-universe.md).
