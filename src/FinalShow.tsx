import { memories } from './content'
import { Photo } from './Photo'
import pair from './bears.svg'
import './show.css'

export function FinalShow({open}:{open:()=>void}){
  return <>
    <p className="hand">One last present, Babi…</p>
    <div className="cinema" aria-hidden="true">
      <div className="lamps">✦ · ✦ · ✦ · ✦ · ✦ · ✦ · ✦</div>
      {memories.map((m,i)=><div className="shot" key={m.photo} style={{animationDelay:(.7+i*2)+'s'}}>
        <Photo file={m.photo} alt=""/>{m.caption}</div>)}
      <div className="cuddle"><img src={pair} alt=""/></div>
      {Array.from({length:28},(_,i)=><i key={i} style={{left:((i*53)%100)+'%',animationDelay:-i/5+'s',animationDuration:(3+i%4)+'s'}}>•</i>)}
    </div>
    <p>Merry Christmas, Gre! Ikaw pa rin ang favorite kong gift.</p>
    <button className="primary" onClick={open}>Open last gift</button>
  </>
}
