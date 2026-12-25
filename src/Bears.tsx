import { useEffect, useRef, useState } from 'react'

export function Bears() {
  const [reaction, react] = useState('')
  const last = useRef({ bear:'', time:0 })
  const start = useRef(0)
  const messages: Record<string,string> = {
    kiss:'Mwah! ♡', blush:'Hihi, Babi!', hug:'Yakap, Babi!', sleep:'Zzz…', smooch:'Kiss kita! ♡',
  }
  useEffect(()=>{
    const timer = window.setTimeout(()=>react(reaction ? '' : 'sleep'), reaction ? 3200 : 18000)
    return ()=>clearTimeout(timer)
  },[reaction])
  function tap(name:string) {
    const now = Date.now()
    const {bear,time} = last.current
    if (now-time < 2000 && name !== bear) react('hug')
    else if (now-time < 550 && name === bear) react('smooch')
    else react(name==='Wesly'?'kiss':'blush')
    last.current = {bear:name,time:now}
  }
  return <div className={'twins '+reaction}>
    {['Wesly','Gre'].map(name=><button key={name} aria-label={name+' Bear'}
      onClick={()=>tap(name)}
      onPointerDown={e=>{
        start.current=e.clientX
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={e=>{
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
        const dx = Math.max(-36,Math.min(36,e.clientX-start.current))
        e.currentTarget.style.translate = dx+'px'
      }}
      onPointerUp={e=>{
        e.currentTarget.style.translate=''
        if ((e.clientX-start.current)*(name==='Gre'?-1:1)>20) {
          last.current={bear:name==='Gre'?'Wesly':'Gre',time:Date.now()}
          react('hug')
        }
      }}
      onPointerCancel={e=>{e.currentTarget.style.translate=''}} />)}
    {reaction && <span role="status">{messages[reaction]}</span>}
  </div>
}
