import { Voice } from './Audio'
import { useBadge } from './Rewards'
import { useRef, useState, type PointerEvent } from 'react'
import { photos, story, memories } from './content'
import { Dialog } from './Dialog'
import { photoUrl } from './Photo'
import { shuffle, solved, swap } from './puzzle'

type Drag = { id: number; from: number; x: number; y: number }
type Props = { file?: string; board: number[]; update: (board: number[]) => void; next: () => void }

function targetAt(event: PointerEvent) {
  const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('[data-slot]')
  return Number(target?.dataset.slot ?? -1)
}

export function Puzzle({ board, update, next, file=photos.puzzle }: Props) {
  const [selected, select] = useState<number | null>(null)
  const [preview, showPreview] = useState(false)
  const [failed, setFailed] = useState(false)
  const drag = useRef<Drag | null>(null)
  const moved = useRef(false)
  const [hover, setHover] = useState(-1)
  const done = solved(board)
  useBadge(file===photos.puzzle?'puzzle':'bonus'+Math.sqrt(board.length),done)
  const source = photoUrl(file)
  const size = Math.sqrt(board.length)

  function choose(slot: number) {
    if (selected === null) return select(slot)
    update(swap(board, selected, slot))
    select(null)
  }

  function start(event: PointerEvent<HTMLButtonElement>, from: number) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { id: event.pointerId, from, x: event.clientX, y: event.clientY }
    moved.current = false
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const touch = drag.current
    if (touch?.id !== event.pointerId) return
    const dx = event.clientX - touch.x, dy = event.clientY - touch.y
    if (!moved.current && Math.hypot(dx, dy) < 6) return
    moved.current = true
    setHover(targetAt(event))
    const piece = event.currentTarget.firstElementChild as HTMLElement
    piece.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.06)'
  }

  function end(event: PointerEvent<HTMLButtonElement>, canceled = false) {
    const touch = drag.current
    if (touch?.id !== event.pointerId) return
    drag.current = null
    setHover(-1)
    const piece = event.currentTarget.firstElementChild as HTMLElement
    piece.style.removeProperty('transform')
    // Pointer capture can still fire a click after a short slip beyond the board.
    const target = canceled ? -1 : targetAt(event)
    if (target < 0 || moved.current) {
      moved.current = true
      select(null)
      if (target >= 0) update(swap(board, touch.from, target))
    }
  }

  return <>
    {file===photos.puzzle && <h1>You complete <em>me</em></h1>}
    <p className="intro" aria-live="polite">{done ? story.solved : 'Drag a piece onto another, or tap two to swap.'}</p>
    <div style={{ gridTemplateColumns:'repeat('+size+',1fr)' }} className={'board' + (done ? ' solved' : '')}>
      {board.map((tile, slot) => <button key={slot} data-slot={slot}
        aria-label={'Piece ' + (tile + 1) + ' in position ' + (slot + 1)}
        aria-pressed={selected === slot} disabled={done}
        className={hover === slot ? 'target' : ''}
        onPointerDown={event => start(event, slot)} onPointerMove={move}
        onPointerUp={event => end(event)} onPointerCancel={event => end(event, true)}
        onLostPointerCapture={event => end(event, true)}
        onClick={event => { if (event.detail === 0 || !moved.current) choose(slot) }}>
        <span className="piece">
          {failed ? tile + 1 : <img draggable={false} alt="" src={source} onError={() => setFailed(true)}
            style={{ width:size*100+'%',height:size*100+'%', left: -(tile % size)*100+'%', top: -Math.floor(tile/size)*100+'%' }}/>}
        </span>
        {!done && tile === slot && <small aria-label="Correct">✓</small>}
      </button>)}
    </div>
    {done && file===photos.puzzle && <Voice name="03-puzzle"/>}
    {done ? <button className="primary" onClick={next}>Continue</button>
      : <button className="secondary" onClick={() => showPreview(true)}>Preview picture</button>}
    {preview && <Dialog title="Our picture" close={() => showPreview(false)}>
      {failed ? <p>Arrange the numbers from 1 to {board.length}, left to right, starting at the top.</p> : <img className="preview" src={source} alt="Our puzzle together" />}
    </Dialog>}
  </>
}

export function BonusPuzzle(){
  const [photo, choose]=useState(0)
  const [tiles, set]=useState<number[]>([])
  const memory=memories[photo]
  if (tiles.length) return <Puzzle file={memory.photo} board={tiles} update={set} next={()=>set([])}/>
  return <>
    <p>Choose a memory and a puzzle size.</p>
    <div className="room-links">{memories.map((item,i)=>
      <button key={item.photo} aria-pressed={photo===i} onClick={()=>choose(i)}>{item.caption}</button>)}</div>
    <div className="room-links">{([3,4] as const).map(n=>
      <button key={n} onClick={()=>set(shuffle(n))}>{n} × {n}</button>)}</div>
  </>
}
