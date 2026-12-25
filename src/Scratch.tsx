import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { useRewards } from './Rewards'
import { Photo } from './Photo'
import { memories } from './content'

const prizes=['One date, your pick. I’ll bring the snacks!', 'Cutest smile award goes to Gre!','One more kiss, please. ♡']

export function Scratch(){
  const [index,pick]=useState(0)
  const {badges,earn}=useRewards()
  const canvas=useRef<HTMLCanvasElement>(null)
  const spots=useRef(new Set<number>())
  const id=index===0?'scratch':'card'+index
  const revealed=badges.includes(id)
  useEffect(()=>{
    spots.current.clear()
    const ctx=canvas.current?.getContext('2d')
    if(!ctx)return
    const gradient=ctx.createLinearGradient(0,0,600,300)
    gradient.addColorStop(0,'#bb4865')
    gradient.addColorStop(.5,'#fba884')
    gradient.addColorStop(1,'#c76784')
    ctx.fillStyle=gradient
    ctx.fillRect(0,0,600,300)
    ctx.fillStyle='#fff9de'
    for(let x=0;x<620;x+=40)for(let y=0;y<330;y+=42){
      ctx.font='23px serif'
      ctx.fillText('✦',x+y%3*8,y)
    }
    ctx.globalCompositeOperation='destination-out'
  },[index])
  function scratch(e:PointerEvent<HTMLCanvasElement>){
    const surface=e.currentTarget
    if(e.type==='pointerdown')surface.setPointerCapture(e.pointerId)
    if(!surface.hasPointerCapture(e.pointerId))return
    const rect=surface.getBoundingClientRect()
    const x=600*(e.clientX-rect.left)/rect.width
    const y=300*(e.clientY-rect.top)/rect.height
    if(x<0||y<0||x>=600||y>=300)return
    const ctx=surface.getContext('2d')!
    ctx.beginPath()
    ctx.arc(x,y,43,0,Math.PI*2)
    ctx.fill()
    spots.current.add(Math.floor(x/60)+10*Math.floor(y/60))
    if(spots.current.size>=12)earn(id)
  }
  return <>
    <p>Rub the sparkles to open your present.</p>
    <div className="scratch">
      <p aria-hidden={!revealed} className="hand">{prizes[index]}</p>
      {!revealed && <canvas key={index} ref={canvas} width="600" height="300" onPointerMove={scratch} onPointerDown={scratch}/>}
    </div>
    {revealed && index===1 && <Photo file={memories[2].photo} alt="Gre’s smile"/>}
    {revealed?<button className="secondary" onClick={()=>pick((index+1)%prizes.length)}>Next gift</button>
      : <button className="chip" onClick={()=>earn(id)}>Reveal</button>}
  </>
}
