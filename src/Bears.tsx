import { useRewards } from './Rewards'
import pair from './bears.svg'
import { useEffect, useRef, useState } from 'react'

export function Bears() {
  const {earn}=useRewards()
  const held=useRef(false)
  const timer=useRef<number>(0)
  useEffect(()=>()=>clearTimeout(timer.current),[])
  const [reaction, react] = useState('')
  const last = useRef({ bear:'', time:0 })
  const start = useRef(0)
  const messages: Record<string,string> = {
    hold:'Extra long hug! ♡', kiss:'Mwah! ♡', blush:'Hihi, Babi!', hug:'Yakap, Babi!', sleep:'Zzz…', smooch:'Kiss kita! ♡',
  }
  useEffect(()=>{
    const timer = window.setTimeout(()=>react(reaction ? '' : 'sleep'), reaction ? 3200 : 18000)
    return ()=>clearTimeout(timer)
  },[reaction])
  function tap(name:string) {
    if(held.current){held.current=false;return}
    const now = Date.now()
    const {bear,time} = last.current
    if (now-time < 2000 && name !== bear) {react('hug');earn('hug')}
    else if (now-time < 550 && name === bear) react('smooch')
    else react(name==='Wesly'?'kiss':'blush')
    last.current = {bear:name,time:now}
  }
  return <div className={'twins '+reaction}>
    {['Wesly','Gre'].map(name=><button key={name} aria-label={name+' Bear'}
      onClick={()=>tap(name)}
      onPointerDown={e=>{
        held.current=false
        clearTimeout(timer.current)
        timer.current=window.setTimeout(()=>{held.current=true;earn('hold');react('hold')},3000)
        start.current=e.clientX
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={e=>{
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
        const dx = Math.max(-36,Math.min(36,e.clientX-start.current))
        e.currentTarget.style.translate = dx+'px'
      }}
      onPointerUp={e=>{
        clearTimeout(timer.current)
        e.currentTarget.style.translate=''
        if ((e.clientX-start.current)*(name==='Gre'?-1:1)>20) {
          earn('hug')
          last.current={bear:name==='Gre'?'Wesly':'Gre',time:Date.now()}
          react('hug')
        }
      }}
      onPointerCancel={e=>{clearTimeout(timer.current);e.currentTarget.style.translate=''}} />)}
    {reaction && <span role="status">{messages[reaction]}</span>}
  </div>
}

const moods = [
  ['Happy','Sayaw tayo, Babi!','dance'], ['Sad','Dito lang ako. Yakap muna.','hug'],
  ['Mad','Peace muna? May iris ako para sa ’yo.','peace'], ['Sleepy','Pikit na tayo, Babi. Good night.','sleep'],
  ['Sweet','Isang kiss para sa ’yo!','smooch'], ['Clingy','Sige, Babi. Walang limit ang yakap.','hug'],
]

export function Mood() {
  const [chosen, setChosen] = useState(0)
  const [hugs, count] = useState(0)
  const [name, message, pose] = moods[chosen]
  return <>
    <div key={name+hugs} className={'mood '+pose}>
      <img src={pair} alt="Wesly and Gre together"/>{pose==='peace' && <span>⚘</span>}
    </div>
    <p role="status" className="hand">{message}</p>
    <div className="room-links">{moods.map(([m],i)=>
      <button key={m} aria-pressed={i===chosen} onClick={()=>setChosen(i)}>{m}</button>)}</div>
    {name==='Clingy' && <><button className="primary" onClick={()=>count(hugs+1)}>Another hug</button><p>{hugs} ♡</p></>}
  </>
}
