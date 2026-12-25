// Each line is a separate slip of paper. Preserve order for saved notes.
const reasons = `I love how your smile reaches me before your laugh does.
Ang cute mo pag sobrang focused ka sa game mo.
I love the way your hugs make me want to stay a little longer.
Paborito ko pa rin ang luto mo.
I love that we get to call each other Babi.
Ang sarap sa pakiramdam na gusto mo akong katabi.
I love the little pause right before a kiss.
You make me want to look for cute things to show you.
Gusto ko ’yung simpleng magkatabi lang tayo.
I love how easily you make me laugh along with you.
You make pink feel like a whole holiday.
I love seeing you get excited about something tiny.
I love your lips, lalo na pag nakangiti ka.
You make an ordinary date at home worth remembering.
I love that just saying your name makes me smile.
I love getting to be the makulit one with you.
I love that every iris makes me think of you.
Kahit anong laro pa ’yan, ang saya mong panoorin.
I love that I get to miss you and know who to hug.
You make a quiet room feel warm.
I love getting a second hug before the first one ends.
I love the thought of you reading these right now.
Ang gaan sa loob pag naririnig ko ’yung tawa mo.
I love being the one who gets to say goodnight, Babi.
You make me want to build tiny worlds just for you.`

const compliments = `Gre, ang ganda mo.
You have the sweetest laugh in any room.
Pink looks like it was made for you.
You’re cuter than both of these bears combined.
Your smile deserves its own photo album.
Five stars sa chef ko!
Your hugs are my favorite place to rest.
I’d recognize that laugh anywhere.
Your taste in cute things is excellent. Exhibit A, me.
Ang lakas ng dating mo sa ’kin, Babi.
You look adorable when you’re concentrating.
Walang tatalo sa lambing mo.
You could give a masterclass in cuddling.
Your smile wins against every filter.
Ang cute ng pagiging clingy mo.
You’re a better Christmas surprise than anything under that tree.
Your kisses deserve a standing ovation.
You’re my favorite person to photograph.
I like your face even more than my favorite view.
Your voice is the sound I want after a long day.
You make even a tiny phone game look fun.
Your name is beautiful, Gre.
Ang galing mong magpasaya ng isang makulit na Wesly.
You’re lovely in every candid picture.
You make being yourself look so good.`

const reminders = `Babi, pahinga ka rin.
You can say you need a hug. I’ll understand.
Kahit walang kwento, okay lang. Tabi tayo.
I’m proud of the small steps, too.
You can take your time finding the words.
I want to hear your side, even when it’s hard.
You deserve the same tenderness on a bad day.
Tubig muna, love. Hihintayin kita rito.
I’m on your side when the day feels too big.
One small thing at a time, Babi.
You can ask for quiet. I can be quiet with you.
You never have to earn a kiss from me.
You’re allowed to change your mind.
If the day is heavy, tell me which part I can carry.
You can start again after a nap.
I’ll listen first. Saka na ang pangungulit.
You’re worth the time it takes to understand you.
It’s okay to leave something for tomorrow.
You can always come back to these words.
Mahal kita kahit pagod ka na today.`

const funny = `Babi, ilang pindot na ’yan? May attendance ba?
Your next kiss has been approved by both bears.
May bug yata. Every time I see you, kinikilig ako.
Breaking news! Local boyfriend requests one more hug.
Ang clingy mo. Anyway, pwede bang tumabi?
This note is redeemable for one very dramatic mwah.
Kung may leaderboard sa pangungulit, top one ako.
Your chef rating is five stars. My dishwashing application is open.
The teddy bears called. They want their cuddle expert back.
One swipe turned into a whole website. Grabe ka, Gre.
Sorry, walang skip button sa lambing ko today.
Low battery na si Wesly. Recharge with hugs.
This jar contains 100 notes and zero vegetables.
I checked twice. Ikaw pa rin ang mas clingy.
Achievement unlocked! Napangiti mo ’ko kahit wala ka rito.`

const romantic = `If I could step through this screen, I’d hold you first.
July 9 gave me a face to go with the name I’d been smiling at.
October 21 is my favorite square on the calendar.
Merry Christmas sa paborito kong tao.
I still want to be first to say I love you today.
Let’s stay in this little moment for one more minute.
I’d swipe right all over again.
I remember our first sleepover whenever I wish you were next to me.
A thousand pink lights still wouldn’t outshine your smile.
I want a kiss that turns into a laugh halfway through.
I made you a little sky because one star wasn’t enough.
If you find this one at night, goodnight kiss kita.
Sa dinami-dami ng pangalan, Babi ang gusto kong tawag mo sa ’kin.
The best part of this gift is knowing who gets to open it.
Gre, mahal na mahal kita. Love, Wesly.`

export const groups=[reasons,compliments,reminders,funny,romantic].map(text=>text.split('\n'))
export const messages=groups.flat()
export function draw(badges:string[]):number|undefined{
  const remaining=messages.map((_,i)=>i).filter(i=>!badges.includes('note'+i))
  return remaining[Math.floor(Math.random()*remaining.length)]
}
