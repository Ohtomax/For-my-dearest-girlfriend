import { Voice } from './Audio'
import { useState } from 'react'
import { story, photos } from './content'
import { FinalShow } from './FinalShow'
import { Photo } from './Photo'
import bears from './bears.svg'
import mail from './mail.svg'

export function Letter({ next }: { next: () => void }) {
  return <article>
    <img src={mail} alt="" />
    <h1>Dear <em>{story.name},</em></h1>
    {story.letter.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
    <p className="hand">{story.signature} ♡</p>
    <button className="primary" onClick={next}>One last question</button>
  </article>
}

type Props = { go: (chapter: number) => void; finished: boolean; finish: () => void }
export function Finale({ go, finished, finish }: Props) {
  const [show,celebrate]=useState(false)
  const [thinking, setThinking] = useState(false)
  if(show && !finished)return <FinalShow open={finish}/>
  if (!finished) return <>
    <img className="bears" src={bears} alt=""/>
    <h1>Would you choose me <em>all over again?</em></h1>
    <button className="primary" onClick={()=>celebrate(true)}>Yes, always ♡</button>
    <button className="secondary" onClick={() => setThinking(true)}>Let me think</button>
    {thinking && <p className="hand" role="status">Take your time, love. I’m right here.</p>}
  </>

  return <div className="reveal">
    <div className="hearts" aria-hidden="true">{Array.from({length: 9}, (_, i) =>
      <span key={i} style={{animationDelay: i * .16 + 's'}}>♥</span>)}</div>
    <div className="polaroid"><Photo file={photos.finale} alt="My favorite picture of us" /></div>
    <h1>I love you, <em>always.</em></h1>
    <p className="hand">{story.ending}</p>
    <Voice name="06-i-love-you"/>
    <div className="revisit">
      <button onClick={() => go(4)}>Memories</button>
      <button onClick={() => go(5)}>Surprises</button>
      <button onClick={() => go(9)}>Letter</button>
    </div>
    <button className="primary" onClick={() => go(1)}>Replay our story</button>
  </div>
}
