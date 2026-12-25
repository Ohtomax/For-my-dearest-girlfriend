# Wesly’s replacement checklist

Everything works without recordings. Use the [photo folder](../public/photos/README.md) for the nine JPEGs. Replace each file under its exact name. Convert HEIC with Preview → File → Export → JPEG first. Keep a square picture for the puzzle. Remove location metadata and use only images you both want to share.

| Filename | Suggested picture |
| --- | --- |
| 01-kiss.jpg | Your kiss |
| 02-puzzle.jpg | Both faces centered |
| 03-memory.jpg | Meeting in July or an early photo |
| 04-memory.jpg | First date |
| 05-memory.jpg | Gre smiling |
| 06-memory.jpg | A cozy moment together |
| 07-memory.jpg | Anniversary |
| 08-memory.jpg | Christmas or a recent moment |
| 09-finale.jpg | Favorite photo together |

The matching game, timeline, bonus puzzles, photobooth and finale reuse these pictures.

## Optional audio

Save recordings in `src/recordings/`. Use **one** M4A or MP3 per slot. iPhone Voice Memos can be saved to Files. Keep the actual extension. The names below show M4A examples.

| Filename | Moment |
| --- | --- |
| 01-welcome.m4a | Welcome to the room |
| 02-kiss.m4a | Gift opens |
| 03-puzzle.m4a | Congratulations after the puzzle |
| 04-miss-me.m4a | Open when you miss me |
| 05-goodnight.m4a | Sleepy note |
| 06-i-love-you.m4a | Last gift |
| music.mp3 | Optional background track you have permission to use |

Media files are ignored by Git. The build can still contain them. Anyone with the site files can see them and read the letter. Keep unrelated files out of public. No uploading is required.

## Before handing it over

- [ ] Open each of the nine pictures and check the square crop on the puzzle and arcade tiles.
- [ ] Check the six captions and Wesly’s letter in `src/content.ts`. Review the editable jar messages in `src/messages.ts` and the optional coupons in `src/Shop.tsx`.
- [ ] Leave the audio folder empty for a silent story, or place the recordings directly under the exact basenames above. Use lowercase extensions. The app accepts M4A and MP3, including `music.m4a`. Only include one format per slot. Keep other recordings outside the project.
- [ ] Restart the preview after changing files. Use Chapters for music and sound switches. Try the message buttons in the story.
- [ ] Use a fresh browser profile when testing if you want to preserve your progress. Otherwise finish the story and choose Replay before handing over the same device.
