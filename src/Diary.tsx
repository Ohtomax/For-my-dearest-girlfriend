import { useRef, useState } from 'react'
import { useRewards } from './Rewards'
import { Secret } from './Secrets'
import { memories, photos } from './content'
import { Photo } from './Photo'

const pages = [
  ['The swipe',photos.kiss,'Sa Tinder nagsimula. Swipe right, Babi!'],
  ...[0,1,3,4].map(i=>[memories[i].caption,memories[i].photo,memories[i].note]),
  ['Our first Christmas',memories[5].photo,'December 25, 2026. To be continued, Babi. ♡'],
]

export function Diary() {
  const {earn}=useRewards()
  const [secret,reveal]=useState(false)
  const [index, turn] = useState(0)
  const x = useRef(0)
  const [title,photo,words] = pages[index]
  return <>
    <div key={index} className="diary" onPointerDown={e=>{
      x.current=e.clientX
      e.currentTarget.setPointerCapture(e.pointerId)
    }} onPointerUp={e=>{
      const dx=e.clientX-x.current
      if(Math.abs(dx)>40) turn(Math.max(0,Math.min(pages.length-1,index+(dx<0||!index?1:-1))))
    }}>
      <Photo file={photo} alt={title}/>
      <h2>{title}</h2><p>{words}</p>
    </div>
    <Secret number={10+index}/>
    <button className="chip" onClick={()=>{earn("portrait");reveal(!secret)}}>{secret?"Hide photo":"Look behind the page"}</button>
    {secret && <Photo file={photos.finale} alt="A secret picture of us"/>}
    <div className="room-links">
      <button disabled={!index} onClick={()=>turn(index-1)}>Previous</button>
      <button disabled={index===pages.length-1} onClick={()=>turn(index+1)}>Next page</button>
    </div>
  </>
}
