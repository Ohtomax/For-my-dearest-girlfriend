import { useRewards } from './Rewards'
import { useState, useEffect } from 'react'
import { memories } from './content'
import { Dialog } from './Dialog'
import { Photo } from './Photo'
import mail from './mail.svg'

export function Envelope({ open }: { open: () => void }) {
  return <button className="envelope-button" onClick={open}><img src={mail} alt=""/>A letter for you</button>
}

export function Memories({ go, visited }: { go: (chapter: number) => void; visited: boolean }) {
  const {earn}=useRewards()
  const [count, setCount] = useState(() =>
    visited || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? memories.length : 1)
  const [active, setActive] = useState<typeof memories[number]>()
  const all = count === memories.length
  useEffect(() => {
    if (all) return
    const timer = window.setTimeout(() => setCount(count + 1), 1000)
    return () => window.clearTimeout(timer)
  }, [all, count])

  return <>
    <h1>Our <em>memories</em></h1>
    <p className="intro">Tap a photo for a little note.</p>
    <div className="gallery">
      {memories.slice(0, count).map((memory,i) => <button key={memory.photo} onClick={() => {earn('memory'+i); setActive(memory)}}>
        <Photo file={memory.photo} alt=""/>{memory.caption}
      </button>)}
    </div>
    {all ? <>
      <Envelope open={() => go(9)}/>
      <button className="secondary" onClick={() => go(5)}>Explore a few more surprises</button>
    </> : <button className="secondary" onClick={() => setCount(memories.length)}>Show all</button>}
    {active && <Dialog title={active.caption} close={() => setActive(undefined)}>
      <Photo file={active.photo} alt={active.caption}/>
      <p className="hand">{active.note}</p>
    </Dialog>}
  </>
}
