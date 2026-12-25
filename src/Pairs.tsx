import { useBadge } from './Rewards'
import { useState } from 'react'
import { memories } from './content'
import { Photo } from './Photo'

function deal(){
  const deck = memories.flatMap((_,i)=>[i,i])
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[deck[i],deck[j]]=[deck[j],deck[i]]
  }
  return deck
}

export function Pairs(){
  const [deck, shuffle] = useState(deal)
  const [open, flip] = useState<number[]>([])
  const [matched, match] = useState<number[]>([])
  const done=matched.length===memories.length
  useBadge('pairs',done)
  function pick(i:number){
    if(open.includes(i)||matched.includes(deck[i]))return
    if(open.length===1 && deck[open[0]]===deck[i]){
      match([...matched,deck[i]])
      flip([])
    }else flip(open.length===1?[open[0],i]:[i])
  }
  return <>
    <p>{done?'All six memories found!':open.length===2?'Try two more cards.':'Find the matching photos.'}</p>
    <div className="pairs">{deck.map((id,i)=>{
      const shown=open.includes(i)||matched.includes(id)
      return <button key={i} data-pair={id} disabled={shown} aria-label={shown?memories[id].caption:'Card '+(i+1)}
        onClick={()=>pick(i)}>{shown?<><Photo file={memories[id].photo} alt=""/><small>{id+1}</small></>:'♡'}</button>
    })}</div>
    {matched.length>0 && <p className="hand" role="status">{memories[matched.at(-1)!].note}</p>}
    {done && <button className="secondary" onClick={()=>{match([]);shuffle(deal())}}>Play again</button>}
  </>
}
