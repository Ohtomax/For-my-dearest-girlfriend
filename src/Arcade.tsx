import { BonusPuzzle } from './Puzzle.tsx'
import { useBadge } from './Rewards'
import { Garden } from './Extras'
import { Pairs } from './Pairs'
import bears from './bears.svg'
import { useEffect, useRef, useState } from 'react'
import './arcade.css'

const games = ['Catch My Love','Kiss the Babi','Find Our Memories','Photo puzzles','Grow My Love']

export function Arcade() {
  const [game, play] = useState('')
  if (!game) return <div>{games.map(title=>
    <button key={title} className="secondary" onClick={()=>play(title)}>{title}</button>)}</div>
  return <>
    <div className="game-head"><button className="chip" onClick={()=>play('')}>← Games</button><b>{game}</b></div>
    {game===games[0] && <Catcher/>}
    {game===games[1] && <Kisses/>}
    {game===games[2] && <Pairs/>}
    {game===games[3] && <BonusPuzzle/>}
    {game===games[4] && <Garden grow next={()=>play("")}/>}
  </>
}

function useRound() {
  const [mode, set] = useState<'ready'|'play'|'easy'|'paused'>('ready')
  const quiet=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(()=>{
    function pause() {
      if (document.hidden) set(previous=>previous==='play'?'paused':previous)
    }
    document.addEventListener('visibilitychange',pause)
    return ()=>document.removeEventListener('visibilitychange',pause)
  },[])
  const controls=<div className="room-links">
    {!quiet && <button onClick={()=>set(mode==='play'?'paused':'play')}>{mode==='play'?'Pause':mode==='paused'?'Resume':'Play'}</button>}
    <button aria-pressed={mode==='easy'} onClick={()=>set('easy')}>Relaxed</button>
  </div>
  return {mode,controls,playing:mode==='play'||mode==='easy'}
}

const nextLane = () => Math.floor(Math.random()*3)
function Catcher() {
  const [lane, move] = useState(1)
  const [step, tick] = useState(0)
  const [target, drop] = useState(nextLane)
  const [score, count] = useState(0)
  const [line, say] = useState('Catch 21 hearts. Tap a lane or slide the basket.')
  const {mode,controls,playing} = useRound()
  const basket = useRef(1)
  useBadge('catch',score>=21)
  const gold = score%6===4

  useEffect(()=>{
    if (mode!=='play'||score>=21) return
    const timer=window.setInterval(()=>tick(s=>s+1),100)
    return ()=>clearInterval(timer)
  },[mode,score])

  function catchHeart(index:number) {
    if(index===target) {
      count(s=>Math.min(21,s+(gold?2:1)))
      say(gold?'Gold! Two hearts for Gre.':['Cute mo, Babi!','I love your smile.','Ang galing mo!'][score%3])
    } else say('Try the next one. ♡')
    tick(0)
    drop(nextLane())
  }
  useEffect(()=>{
    if(step>=22) catchHeart(basket.current)
  },[step])
  function position(index:number) {
    basket.current=index
    move(index)
  }
  if(score>=21) return <><p className="hand">21 hearts for Babi!</p>
    <button className="secondary" onClick={()=>count(0)}>Play again</button></>
  return <>
    <p className="score">{score} / 21</p>
    <div className="field" onPointerMove={e=>{
      if(!e.buttons||mode!=='play') return
      const box=e.currentTarget.getBoundingClientRect()
      position(Math.max(0,Math.min(2,Math.floor((e.clientX-box.left)*3/box.width))))
    }}>
      {[0,1,2].map(i=><button aria-label={'Lane '+(i+1)+(i===target?' with heart':'')} key={i} className="lane" disabled={!playing}
        onPointerDown={()=>position(i)} onClick={()=>{if(mode==='easy')catchHeart(i);else position(i)}}>
        {target===i && <span style={{top:mode==='easy'?'30%':step*3.3+'%'}} className={'falling'+(gold?' gold':'')}>♥</span>}
        {lane===i && <span className="basket">🧺</span>}
      </button>)}
    </div>
    <p aria-live="polite">{line}</p>{controls}
  </>
}

function Kisses() {
  const {mode,controls,playing} = useRound()
  const [score, count] = useState(0)
  const [position, move] = useState(4)
  const done = score===21
  useBadge('kisses',done)
  useEffect(()=>{
    if(mode!=='play'||done) return
    const timer=window.setInterval(()=>move(p=>(p+1+Math.floor(Math.random()*8))%9),1250)
    return ()=>clearInterval(timer)
  },[mode,done])
  return done ? <>
    <p className="hand">21 kisses! Isa pa?</p>
    <p>Okay na, Babi! Puro kiss na mukha ko HAHAHA.</p>
    <button className="secondary" onClick={()=>count(0)}>Play again</button>
  </> : <>
    <p className="score">{score} / 21</p>
    <div className="field">
      <button className="runner" aria-label="Kiss Wesly" disabled={!playing}
        style={{left:position%3*33+'%',top:Math.floor(position/3)*32+'%',backgroundImage:'url('+bears+')'}}
        onClick={()=>{ count(score+1); move(p=>(p+4)%9) }}>
        {score>0 && <span key={score}>💋</span>}
      </button>
    </div>
    <p>Tap Wesly Bear to give him 21 kisses.</p>
    {controls}
  </>
}
