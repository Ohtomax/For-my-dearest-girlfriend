import { Voice } from './Audio'
import { Component, Suspense, lazy, useState, useCallback, type ReactNode } from 'react'
import { RoomSecret, Secret } from './Secrets'
import { Scratch } from './Scratch'
import { Collection } from './Collection'
import { Jar } from './Jar'
import { Booth } from './Booth'
import { Garden } from './Extras'
import mail from './mail.svg'
import { Shop } from './Shop'
import { Balance, useRewards } from './Rewards'
import { Arcade } from './Arcade'
import { Sky } from './Sky'
import { Diary } from './Diary'
import { Dialog } from './Dialog'
import { chapters, type Progress } from './progress'
import { Bears, Mood } from './Bears'
import './room.css'

const Dollhouse=lazy(()=>import('./Dollhouse'))
class SafeRoom extends Component<{children:ReactNode;fail:()=>void}>{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(){this.props.fail()}
  render(){return this.state.failed?null:this.props.children}
}

type Props = { state: Progress; go: (chapter: number) => void }
export function Room({ state, go }: Props) {
  const {earn}=useRewards()
  const [flat,switchView]=useState(()=>!window.WebGL2RenderingContext)
  const fail=useCallback(()=>switchView(true),[])
  const [nameTaps,tap]=useState(0)
  const [panel, open] = useState('')
  function visit(chapter: number) {
    if (state.unlocked.includes(chapter)) go(chapter)
    else open('A little later')
  }
  const spots: [string, number, number, () => void][] = [
    ['Window',22,27,()=>open('Night sky')],
    ['Iris pot',65,63,()=>open('Iris pot')],
    ['Envelope',40,69,()=>visit(9)],
    ['Game console',49,88,()=>open('Arcade')],
    ['Christmas tree',79,45,()=>open('Christmas tree')],
    ['Diary',16,81,()=>open('Diary')],
    ['Gift',82,78,()=>visit(2)],
    ['Photos',58,29,()=>visit(4)],
    ['Bed',13,63,()=>open('Goodnight')],
  ]
  const actions: string[] = ['Arcade','My mood','Shop','Collection','Love jar','Photobooth']
  return <div className="room">
    <div className="room-title"><h1><button className="room-name" onClick={()=>{
      tap(nameTaps+1)
      if(nameTaps%7===6){earn("name");open("Babi × 7")}
    }}>Babi’s room</button></h1><Balance/></div>
    <p>{flat?'Tap a little heart to explore, Gre.':'Drag to turn · Pinch to zoom'}</p>
    {!flat?<SafeRoom fail={fail}><Suspense fallback={<div className="bedroom" aria-label="Loading room"/>}>
      <Dollhouse fail={fail}/>
    </Suspense></SafeRoom>:
    <div className="bedroom">
      <Bears/>
      <img className="pillow-note" src={mail} alt=""/>
      <svg className="flowerpot" aria-hidden="true" viewBox="0 0 58 92">
        <path d="M29 70Q6 58 4 34Q19 38 26 58L28 21L32 54Q38 30 55 28Q50 61 29 70" fill="#72ac79" stroke="#487256"/>
        <path d="M28 23C-5 8 9-4 21 12C18-3 39-1 35 14C52-8 62 18 32 23C53 20 50 43 33 30C35 52 19 49 24 29C3 39 6 17 28 23Z" fill="#ff92d1" stroke="#a63575"/>
        <path d="M20 25L29 22L36 27M29 22V30" stroke="#ffe491" strokeWidth="4"/>
        <path d="M8 60H50L43 89H15Z" fill="#ee9672"/><rect x="5" y="54" width="48" height="11" rx="4" fill="#ffc291"/>
      </svg>
      <Secret number={1}/><Secret number={2}/><Secret number={3}/>
      {spots.map(([label,x,y,click])=><button key={label} aria-label={label} className="spot"
        style={{left:x+'%',top:y+'%'}} onClick={click}><span>♥</span></button>)}
    </div>}
    <button className="primary" onClick={()=>go(state.chapter)}>{state.chapter===2?'Open your gift':'Resume story'}</button>
    <Voice name="01-welcome"/>
    <div className="room-links">
      <button onClick={()=>switchView(!flat)}>{flat?'Try 3D':'2D room'}</button>
      {actions.map(name=><button key={name} onClick={()=>open(name)}>{name}</button>)}
      <button onClick={()=>open('Explore')}>Explore room</button>
    </div>
    {panel && <Dialog key={panel} close={()=>open('')} title={panel}>
      {panel==='Explore' && <nav>{spots.map(([label,,,click])=><button key={label} onClick={click}>{label}</button>)}
        <button onClick={()=>{ earn("hold");open("Extra long hug") }}>Extra long hug</button>
        {[4,6,8,9].map(n=><button key={n} onClick={()=>visit(n)}>{chapters[n-1]}{!state.unlocked.includes(n)&&<small>Locked</small>}</button>)}</nav>}
      {panel==='Goodnight' && <p className="hand">Pikit na, Babi. Isang goodnight kiss muna. ♡</p>}
      {panel==='A little later' && <p>Keep going through the story to unlock this surprise.</p>}
      {panel==='My mood' && <Mood/>}
      {panel==='Diary' && <Diary/>}
      {panel==='Night sky' && <Sky/>}
      {panel==='Arcade' && <Arcade/>}
      {panel==='Shop' && <Shop/>}
      {panel==="Babi × 7" && <p className="hand">Pitong pindot, pitong kisses para sa ’yo, Gre!</p>}
      {panel==="Extra long hug" && <p className="hand" role="status">Extra long hug! ♡</p>}
      {panel==="Iris pot" && <Garden grow next={()=>open("")}/>}
      <RoomSecret panel={panel}/>
      {panel==='Christmas tree' && <Scratch/>}
      {panel==='Collection' && <Collection/>}
      {panel==='Love jar' && <Jar/>}
      {panel==='Photobooth' && <Booth/>}
    </Dialog>}
  </div>
}
