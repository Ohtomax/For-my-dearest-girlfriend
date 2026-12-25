import { useRewards,useBadge } from './Rewards'
import { useState } from 'react'
import { reasons } from './content'

const stars = [[50,31],[28,15],[12,37],[25,62],[50,85],[75,62],[88,37],[72,15]]
const lines = [...reasons,'Ang cute mo maglaro.','I love your smile.','I love you, Gre.']

export function Sky() {
  const {badges,earn}=useRewards()
  const found=stars.map((_,i)=>i).filter(i=>badges.includes('star'+i))
  const [current, choose] = useState(-1)
  const complete = found.length===stars.length
  useBadge('constellation',complete)
  return <>
    <div className="night">
      {complete && <><svg viewBox="0 0 100 100"><polygon points={stars.join(' ')} /></svg><i>✦</i></>}
      {stars.map(([x,y],i)=><button key={i} aria-label={'Star '+(i+1)} aria-pressed={found.includes(i)}
        style={{left:x+'%',top:y+'%'}} onClick={()=>{
          earn('star'+i)
          choose(i)
        }}>✦</button>)}
    </div>
    <p className="hand" role="status">{complete?'Make a wish, Babi.':current===-1?'Tap the stars, Babi.':lines[current]}</p>
  </>
}
