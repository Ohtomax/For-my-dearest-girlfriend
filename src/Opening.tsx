import { Voice } from './Audio'
import { useBadge } from './Rewards'
import { useState, type FormEvent } from 'react'
import { checkDate } from './dates'
import { story, photos } from './content'
import { Photo } from './Photo'
import bears from './bears.svg'

const months = 'January February March April May June July August September October November December'.split(' ')
const years = Array.from({ length: new Date().getFullYear() - 1899 }, (_, i) => new Date().getFullYear() - i)
const pad = (value: number) => String(value).padStart(2, '0')

export function Opening({ next }: { next: () => void }) {
  const [misses, setMisses] = useState(0)
  const [hint, setHint] = useState(false)
  const [message, setMessage] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const input = [fields.get('year'), fields.get('month'), fields.get('day')].join('-')
    const result = checkDate(input, story.start, misses)
    if (result === 'match') return next()
    if (result === 'invalid') return setMessage('That date isn’t on the calendar, love.')
    setMisses(misses + 1)
    setMessage(misses === 0 ? story.miss : 'Isa pa, Babi. You’ve got this!')
    if (result === 'hint') setHint(true)
  }

  return <form onSubmit={submit} className="opening">
    <img className="bears" src={bears} alt="Two little bears cuddling" />
    <p className="hand">{story.greeting}</p>
    <h1>{story.question}</h1>
    <div className="selectors" onChange={() => setMessage('')}>
      <label><select name="month" aria-label="Month" defaultValue="" required>
        <option disabled value="">Month</option>
        {months.map((m, i) => <option value={pad(i + 1)} key={m}>{m}</option>)}
      </select></label>
      <label><select name="day" aria-label="Day" defaultValue="" required>
        <option disabled value="">Day</option>
        {Array.from({ length: 31 }, (_, i) => <option key={i}>{pad(i + 1)}</option>)}
      </select></label>
      <label><select name="year" aria-label="Year" defaultValue="" required>
        <option disabled value="">Year</option>
        {years.map(year => <option key={year}>{year}</option>)}
      </select></label>
    </div>
    <div role="status">{message}</div>
    <button className="primary" type="submit">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3"/><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M12 15v2"/></svg>
      Unlock our story
    </button>
    <button type="button" className="hint" aria-expanded={hint} onClick={() => setHint(!hint)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 22h4"/></svg>
      {hint ? 'Hide hint' : 'Need a hint?'}
    </button>
    {hint && <p className="hand" role="status">{story.hint}</p>}
  </form>
}

export function Gift({ next }: { next: () => void }) {
  const [opened, setOpened] = useState(false)
  useBadge('gift',opened)
  return opened ? <div className="reveal">
    <div className="polaroid"><Photo file={photos.kiss} alt="A kiss for you" /></div>
    <p className="hand">{story.kiss}</p>
    <Voice name="02-kiss"/>
    <button className="primary" onClick={next}>Next <span>→</span></button>
  </div> : <>
    <h1>{story.gift}</h1>
    <button className="gift" onClick={() => setOpened(true)}>
      <svg viewBox="0 0 240 226" aria-hidden="true">
        <ellipse cx="120" cy="206" rx="106" ry="11" fill="#e4b99e" opacity=".35" stroke="none"/>
        <g fill="#df4865"><path d="M117 77C-17 48 92-42 117 77Z"/><path d="M123 77C257 48 148-42 123 77Z"/>
          <path d="M99 66C25 37 98 23 99 66M141 66C215 37 142 23 141 66" fill="#a83352"/>
          <rect x="104" y="52" width="32" height="32" rx="14"/></g>
        <rect x="34" y="94" width="172" height="111" rx="7" fill="#ffbfc4"/>
        <rect x="24" y="73" width="192" height="36" rx="7" fill="#ffd2d0"/>
        <path d="M103 73h34v132h-34z" fill="#e45370"/>
        <path d="M120 167c-41-30-10-43 0-24 10-19 41-6 0 24" fill="#fff7e5"/>
      </svg>
      Tap to unwrap
    </button>
  </>
}
