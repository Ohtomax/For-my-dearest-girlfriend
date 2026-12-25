import { useState } from 'react'
import { Balance, useRewards } from './Rewards'
import { balance, prices } from './wallet'
import { Photo } from './Photo'
import { photos } from './content'

export const gifts = [
  ['Virtual kiss','Mwah! Isa pa sa noo, Babi.'],
  ['Unlimited hugs','Valid forever. Show me this coupon para sa mahigpit na yakap.'],
  ['Secret compliment','Ang cute ng concentration mo kahit clicky game lang!'],
  ['Mystery photo','A little preview of my favorite picture.'],
  ['Movie date','Ikaw pipili ng movie, ako sa popcorn. Save this for our date.'],
  ['Secret letter','Babi, may aaminin ako. Minsan ang dahilan kung bakit ang kulit ko, gusto ko lang ulit marinig ang tawa mo. I love you. — Wesly'],
  ['Christmas surprise','Christmas date coupon! Let’s pick out something cute and pink together. ♡'],
]

export function Shop(){
  const {badges,earn}=useRewards()
  const [active,show]=useState<number>()
  return <>
    <Balance/>
    <p>Tap to spend hearts. Yours to reopen anytime.</p>
    {active!==undefined && <div className="receipt" role="status">
      {active===3 && <Photo file={photos.finale} alt="Our surprise"/>}
      <p className="hand">{gifts[active][1]}</p></div>}
    <nav>{gifts.map(([title],i)=>{
      const id='buy'+i
      const owned=badges.includes(id)
      return <button key={id} disabled={!owned && balance(badges)<prices[i]}
        onClick={()=>{earn(id); show(i)}}>{title} · {owned?'Open':prices[i]+' ♥'}</button>
    })}</nav>
  </>
}
