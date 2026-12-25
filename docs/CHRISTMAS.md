# Merry Christmas, Babi

**Personalization draft for Wesly’s approval** · Christmas 2026

Keep the ten chapters and the direct route from the gallery to the letter. Use the existing pink scrapbook palette, with five pink irises in the garden. All text below is proposed wording from Wesly to Gre.

## Opening and gift

- **Greeting** — Merry Christmas, Babi! ♡
- **Question** — Kailan naging tayo?
- **Date** — October 21, 2026 unlocks the gift and starts the counter. July 9, 2026 is the day we first met in person.
- **First miss** — Babi, baka ibang special day natin ’yan. Try ulit? ♡
- **Hint** — October 2026, Babi. Three weeks into the month.
- **Gift** — For Gre, from your Babi
- **Kiss photo** — Isa muna dito. Pag magkasama na tayo, may kasamang mahigpit na yakap.
- **Solved puzzle** — Ang cute nating dalawa, ’no? ♡

## Six Polaroids

These are suggested themes. Any favorite pictures of the two of you can go here, even if you don’t have photos from the exact dates.

| File | Caption | Note |
| --- | --- | --- |
| 03-memory.jpg | July 9 | Sa Tinder tayo nagkakilala, pero July 9, 2026 ’yung araw na nakita kita in person. Hi ulit, Babi. ♡ |
| 04-memory.jpg | Our first date | Sa bahay niyo ’yung first date natin. Ang simple lang, pero hanggang ngayon napapangiti ako pag naiisip ko. |
| 05-memory.jpg | Favorite kong ngiti | Alam mo ’yung smile mo bago ka tumawa? Ayun. Ang cute mo talaga. |
| 06-memory.jpg | Our first sleepover | Kung may isang memory tayong gusto kong balikan, ’yun ’yung first sleepover natin sa bahay niyo. |
| 07-memory.jpg | October 21 | Ang sarap pa rin sabihin. Tayo na, Babi. |
| 08-memory.jpg | My Christmas wish | Isang kiss, isang mahabang hug, tapos isa pang hug kasi bitin ’yung una. |

## Just us

Each question has a playful reveal. Every answer can continue.

| Question | Choices | Reveal |
| --- | --- | --- |
| Saan tayo unang nagkakilala? | Tinder / Instagram / Through friends | Sa Tinder! Tapos ngayon pareho na tayong Babi. |
| Sino unang nagsabi ng “I love you”? | Wesly / Gre / Sabay tayo | Ako, si Wesly. Ako rin unang umamin. I love you ulit, Babi. ♡ |
| Sino ang mas clingy sa ating dalawa? | Gre / Wesly / Tie tayo | Ikaw, Babi. Pero sino ba ’tong humihingi ng isa pang hug? |

## Five pink irises

1. Ang sarap ng luto mo, Babi. Pwede pa bang humingi ng second serving?
2. I love your lips. Kaya hirap akong makuntento sa isang kiss lang.
3. Ang cute mo pag clingy ka. Gusto ko rin namang lagi kang malapit sa ’kin.
4. I love your hugs. Pag yakap mo ’ko, gusto ko munang manatili diyan.
5. Paborito kong marinig ’yung tawa mo. Minsan tumatawa na rin ako dahil lang sa ’yo.

## Open when…

| Envelope | Note |
| --- | --- |
| You miss me | Babi, kunwari yakap kita ngayon. Tapos pag nagkita tayo, singilin mo ’ko ng totoong hug. May kiss pang kasama. |
| You’re sad | Dito lang ako, Babi. Kahit wala ka munang gustong sabihin, pwede naman tayong magyakapan lang. |
| You’re mad at me | Babi, alam kong minsan makulit pa rin ako kahit upset ka na. Pahinga muna sa pangungulit. Makikinig ako pag ready ka na. |
| You can’t sleep | Isang goodnight kiss sa noo, isa sa pisngi, tapos isa pa kasi Babi kita. Pikit na, love. |
| You need courage | Isa-isa lang, Babi. Kahit maliit na step muna today, proud ako sa ’yo. |
| You need a little love | Gre, kung katabi kita ngayon, yayakapin muna kita nang mahigpit. Tapos sasabihin ko sa ’yo nang malapit na malapit, mahal na mahal kita. |

## Christmas letter

Dear Babi,

Merry Christmas, Gre! ♡

Kung may nagsabi sa ’kin nung July 9 na gagawa ako ng website para sa babaeng nakilala ko sa Tinder, siguro ang una kong tanong, “Magugustuhan kaya niya kung pink?”

Kaya ayan, Babi. Pink na, may bears pa, may mga iris, at siyempre may kailangan ka pang pindot-pindutin. Ang cute mo kasi pag naglalaro ka ng kung anu-anong clicky games. Ngayon, ako naman ’yung gumawa ng isa para sa ’yo.

Naalala ko ’yung first date natin sa bahay niyo. Tapos sa lahat ng memories natin, ’yung first sleepover natin doon ang gusto kong balikan. Ang saya lang na katabi kita.

Noong October 21, naging tayo. Dalawang buwan at apat na araw pa lang tayong magkasama ngayong Pasko, pero ang dami ko nang paborito sa ’yo. ’Yung luto mo. ’Yung ngiti mo. ’Yung tawa mong nakakahawa. At oo, pati ’yung pagiging clingy mo. Gustong-gusto ko rin naman na yakap mo ’ko.

Ako ’yung unang umamin. Ako rin ’yung unang nagsabi ng “I love you.” Kaya bago matapos ’tong letter, uunahan na ulit kita.

I love you, Babi. Pag natapos mo ’to, pwede bang ako naman ang maging clingy? Gusto kitang yakapin nang matagal.

Your Babi, Wesly ♡

## Finale

Keep “Would you choose me all over again?” and both replies. Under the final photo, show “Merry Christmas, Gre. Sa dinami-dami ng pinindot natin, favorite ko pa rin ’yung swipe na nagpakilala sa ’kin sa ’yo. ♡”

## Implementation and verification after approval

- [ ] Update the story, captions, quiz, reasons and notes in `src/content.ts`. Keep all nine existing JPEG paths and files.
- [ ] Connect the new opening, gift and puzzle text in `src/Opening.tsx` and `src/Puzzle.tsx`. Draw the five iris blooms in `src/Extras.tsx` using the current SVG and CSS approach. Preserve keyboard and touch behavior.
- [ ] Update the sample instructions in `README.md` and the suggested photo themes in `public/photos/README.md`. Keep the actual anniversary out of the public photo guide.
- [x] Verify October 21 unlocks the gift while July 9 and the old demo date stay locked. Check the counter at local midnight on December 25, 2026 for two months and four days.
- [ ] Run tests, lint, type checking and build. Check mobile layout, both paths to the letter, the five blooms, signed letter, finale and replay. No publishing or changes to personal files.
