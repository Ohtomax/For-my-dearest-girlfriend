import { useState } from 'react'
import { useRewards } from './Rewards'
import { draw, messages } from './messages'

export function Jar(){
  const {badges,earn}=useRewards()
  const [current,show]=useState<number>()
  const left=messages.length-badges.filter(id=>id.startsWith('note')).length
  return <>
    <button className="jar" aria-label="Draw a note" disabled={!left} onClick={()=>{
      const i=draw(badges)
      if(i!==undefined){ earn('note'+i);show(i) }
    }}>
      <svg viewBox="0 0 180 170" aria-hidden="true">
        <rect x="23" y="20" width="134" height="142" rx="40" fill="#cce5df" fillOpacity=".42"/>
        {Array.from({length:Math.ceil(left/6)},(_,i)=>
          <rect key={i} x={38+i%3*35} y={132-Math.floor(i/3)*16} width="33" height="17" rx="2"
            transform={'rotate('+(i%2?17:-13)+' '+(53+i%3*35)+' '+(140-Math.floor(i/3)*16)+')'}
            fill={['#ffc4c4','#f18ca5','#fff0b1','#d9aceb'][i%4]}/>)}
        <rect x="36" y="9" width="108" height="23" rx="7" fill="#c18565"/>
        <path d="M90 121C-3 62 76 38 90 73C109 38 183 62 90 121Z" fill="#f36b8f"/>
      </svg>
      {left?'Draw a note':'All 100 saved!'}
    </button>
    {current!==undefined && <div className="receipt reveal" key={current} role="status"><p className="hand">{messages[current]}</p></div>}
    <p>{left} left · Reread saved notes in Collection.</p>
  </>
}

export function SavedNotes(){
  const {badges}=useRewards()
  const ids=badges.filter(id=>id.startsWith('note')).reverse()
  return <><h2>Love notes · {ids.length}/100</h2>
    {ids.map((id,i)=><details key={id}><summary>Note {ids.length-i}</summary>
      <p className="hand">{messages[Number(id.slice(4))]}</p></details>)}</>
}
