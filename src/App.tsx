import { Room } from './Room'
import { Quiz, Garden, Counter, Notes } from './Extras'
import { Memories } from './Memories'
import { Letter, Finale } from './Letter'
import { Puzzle } from './Puzzle.tsx'
import { useSound } from './Audio'
import { Secret } from './Secrets'
import { Rewards } from './Rewards'
import { claim } from './wallet'
import { useCallback, useEffect, useRef, useState } from 'react'
import { chapters, advance, load, save } from './progress'
import { Opening, Gift } from './Opening'
import { Dialog } from './Dialog'
import mail from './mail.svg'
import { Decorations } from './Decorations'

export default function App() {
  const {player,controls}=useSound()
  const [state, setState] = useState(() => load())
  const [room, showRoom] = useState(state.chapter === 2)
  const earn=useCallback((id:string)=>setState(current=>{
    const badges=current.badges ?? []
    const updated=claim(badges,id)
    return badges===updated?current:{...current,badges:updated}
  }),[])
  const [menu, setMenu] = useState(false)
  const main = useRef<HTMLElement>(null)
  const { chapter } = state
  const go = (to: number) => {
    showRoom(false)
    setMenu(false)
    setState(current => advance(current, to))
  }
  const next = () => {
    go(chapter + 1)
    if (chapter === 1) showRoom(true)
  }
  useEffect(() => { save(state) }, [state])
  useEffect(() => {
    main.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [chapter, room])

  return <Rewards.Provider value={{badges:state.badges??[],earn}}>
    {player}
    <Decorations />
    <header>
      <div className="brand"><img src={mail} alt=""/>A Little Universe of Us</div>
      {chapter > 1 && !room && <button className="room-tab" onClick={()=>showRoom(true)}>Room</button>}
      <button className="chapters" onClick={() => setMenu(true)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/></svg>
        Chapters
      </button>
    </header>
    <main tabIndex={-1} ref={main} aria-label={room ? "Babi’s room" : chapters[chapter - 1]}>
      {room ? <Room state={state} go={go}/> : <section key={chapter} className={'paper page-' + chapter}>
        {chapter === 1 && <Opening next={next}/>}
        {chapter === 2 && <Gift next={next}/>}
        {chapter === 3 && state.board && <Puzzle board={state.board} next={next}
          update={board => setState(current => ({ ...current, board }))}/>}
        {chapter === 4 && <Memories go={go} visited={state.unlocked.length > 4}/>}
        {chapter === 5 && <Quiz next={next}/>}
        {chapter === 6 && <Garden next={next}/>}
        {chapter === 7 && <Counter next={next}/>}
        {chapter === 8 && <Notes next={next}/>}
        {chapter === 9 && <Letter next={next}/>}
        {chapter === 10 && <Finale go={go} finished={!!state.finished}
          finish={() => setState(current => ({ ...current, finished: true }))}/>}
        {[2,3,4,6,9,10].includes(chapter) && <Secret number={16+[2,3,4,6,9,10].indexOf(chapter)}/>}
      </section>}
    </main>
    <footer>made with love, just for you <span>♡</span></footer>
    {menu && <Dialog title="Our chapters" close={() => setMenu(false)}>
      {controls}
      <nav>{chapters.map((title, i) => {
        const locked = !state.unlocked.includes(i + 1)
        return <button key={title} disabled={locked || i === 0 && chapter !== 1}
          aria-current={chapter === i + 1 ? 'step' : undefined}
          onClick={() => go(i + 1)}>
          <span>{String(i + 1).padStart(2, '0')}</span>{title}
          {locked ? <small>Locked</small> : chapter === i + 1 && <small>Here</small>}
        </button>
      })}</nav>
    </Dialog>}
  </Rewards.Provider>
}
