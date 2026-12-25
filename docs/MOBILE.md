# Phone acceptance

The primary test is Gre’s iPhone 16 Plus in portrait. The core experience also needs to fit a 320 × 568 viewport.

- [ ] Use the date controls, visit the room and tap Open your gift. Check one-handed reach with Safari controls shown.
- [ ] Try preview, swap and drag. Drop outside the board and interrupt a drag. Rotate and reload after a swap. Check the tile order.
- [ ] Solve the picture and go straight from the gallery to the letter. Also try the quiz, flowers, counter and notes route.
- [ ] Try the room objects and the labeled list. Pause the moving games, switch apps and return. Finish with relaxed controls.
- [ ] Try both puzzle sizes, memory pairs and watering. Verify clear exits and saved awards.
- [ ] Rub a scratch card, try Reveal, revisit notes, draw from the jar, check a shop purchase and reopen a reward.
- [ ] Export a strip using three photos, a caption and a sticker. Verify the saved file opens in Photos or Files.
- [ ] Try unavailable audio, a real recording if available, muted playback and headset controls. Check the last present and replay.

## Automated checks

WebKit and Chromium use 430 × 739 and 320 × 568 CSS pixels with touch. Rotate the puzzle to 814 × 380 and back. Verify no overflow, main controls at least 44 pixels, and the board and its preview control fully inside the portrait viewport. Also run with reduced motion. A physical phone is still needed to check the actual safe areas, audio route, Safari downloads and interruptions from the operating system.

## December 25, 2026 results

- Chromium and WebKit passed the 430 × 739 and 320 × 568 production journeys. Coverage included the date, room, kiss, puzzle, gallery, letter, last gift, quiz, irises, counter, comfort notes and replay. The puzzle survived reload and rotation. Chromium also covered drag, cancellation and off-board release.
- Separate touch checks covered the diary, stars, arcade, scratch-card reveal, jar, shop, collection and PNG creation. The small-screen bonus puzzle preview now fits inside the dialog.
- Tested missing and invalid media, pausing during buffering, and exclusion of unrelated recordings from imports. A silent M4A fixture advanced in muted Chromium. Local headless WebKit stalled at metadata in the app and in an isolated audio element. Audible playback on an actual device is unverified.
- The checklist above remains open for physical-device testing. No real iPhone or Android device was connected.
