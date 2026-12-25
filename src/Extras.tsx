import { Voice } from './Audio'
import { useBadge, useRewards } from './Rewards'
import { useEffect, useState } from 'react'
import { notes, quiz, reasons, story } from './content'
import { elapsed } from './dates'
import { Dialog } from './Dialog'
import { Envelope } from './Memories'
import mail from './mail.svg'
import bears from './bears.svg'

type Props = { next: () => void }

export function Quiz({ next }: Props) {
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const item = quiz[index]
  function proceed() {
    if (index === quiz.length - 1) return next()
    setIndex(index + 1)
    setAnswer('')
  }
  return <>
    <p className="hand">Just us · {index + 1} of {quiz.length}</p>
    <h1 aria-live="polite">{item.question}</h1>
    {item.answers.map(text => <button key={text} className="secondary" aria-pressed={text === answer}
      onClick={() => setAnswer(text)}>{text}</button>)}
    {answer && <>
      <p className="hand" role="status">{answer === item.answers[0] ? "Tama, Babi! " : "Ito ang naaalala ko, Babi. "}{item.reply}</p>
      <button className="primary" onClick={proceed}>Continue</button>
    </>}
  </>
}

export function Garden({ next, grow=false }: Props & {grow?:boolean}) {
  const {earn}=useRewards()
  const [water, pour]=useState(0)
  const stages=["Seed","Sprout","Bud"]
  const full=water===reasons.length*3
  useBadge('grown',full)
  const [active, setActive] = useState<number>()
  const [bloomed, setBloomed] = useState<number[]>([])
  return <>
    <h1>Little things <em>I love</em></h1>
    {grow?<p className="intro">{full?"Your garden is in bloom!":"Iris "+(Math.floor(water/3)+1)+" · "+stages[water%3]}</p>:<p className="intro">Pick a flower to see what I love about you.</p>}
    <div className="garden">{reasons.map((reason, i) =>
      <button key={reason} aria-label={'Flower ' + (i + 1)} aria-pressed={active === i}
        disabled={grow && !bloomed.includes(i)}
        style={grow?{transformOrigin:"bottom",transform:"scaleY("+Math.max(.12,Math.min(1,(water-i*3+.3)/3))+")"}:undefined}
        className={bloomed.includes(i) ? 'bloomed' : ''}
        onClick={() => {
          earn('iris'+i)
          setActive(i)
          if (!bloomed.includes(i)) setBloomed([...bloomed, i])
        }}>
        <svg viewBox="0 0 64 112" aria-hidden="true">
          <path d="M32 110V35M32 95Q7 84 7 62Q31 69 32 95M32 86Q53 78 56 58Q35 63 32 86" fill="#98b47a" stroke="#567652"/>
          <g>
            <path d="M32 36C-2 30 6 2 23 17C20 0 39-4 41 17C58 2 66 30 32 36" />
            <path d="M32 34Q17 15 32 7Q47 15 32 34" fill="#ffe2ec"/>
            <path d="M32 32C13 21 -8 48 11 52Q20 55 26 42C14 65 50 65 38 42Q44 55 53 52C72 48 51 21 32 32" fill="#dc8ec4"/>
            <path d="M20 39L32 33L44 39M32 33V46" stroke="#ffdc79" strokeWidth="4"/>
          </g>
        </svg>
      </button>)}</div>
    {grow && !full && <button className="chip" onClick={()=>{
      pour(water+1)
      if(water%3===2){
        const i=Math.floor(water/3)
        earn('iris'+i)
        setBloomed([...bloomed,i])
        setActive(i)
      }
    }}>Water</button>}
    {active !== undefined && <p className="hand" role="status">{reasons[active]}</p>}
    {!grow && <button className="primary" onClick={next}>Continue</button>}
  </>
}

export function Counter({ next }: Props) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const values = elapsed(story.start, now)
  return <>
    <img src={bears} className="bears" alt=""/>
    <h1>Our time <em>together</em></h1>
    <div className="counter" role="timer">
      {['Years','Months','Days','Hours','Minutes','Seconds'].map((label, i) =>
        <div key={label}><strong>{String(values[i]).padStart(2,'0')}</strong>{label}</div>)}
    </div>
    <p className="hand">And counting… ♡</p>
    <button className="primary" onClick={next}>Continue</button>
  </>
}

export function Notes({ next }: Props) {
  const [note, open] = useState<number>()
  return <>
    <h1>Open <em>when…</em></h1>
    <p className="intro">A few little letters to come back to.</p>
    <div className="notes">
      {notes.map(([title], i) => <button key={title} onClick={() => open(i)}><img src={mail} alt=""/>{title}</button>)}
    </div>
    {note !== undefined && <Dialog title={notes[note][0]} close={() => open(undefined)}>
      <p className="hand">{notes[note][1]}</p>
      {note===0 && <Voice name="04-miss-me"/>}
      {note===3 && <Voice name="05-goodnight"/>}
    </Dialog>}
    <Envelope open={next}/>
  </>
}
