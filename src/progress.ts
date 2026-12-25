import { restore } from './wallet.ts'
import { validBoard, shuffle, solved } from './puzzle.ts'
export const chapters = [
  'The secret date', 'A gift for you', 'You complete me', 'Our memories', 'Just us',
  'Little things', 'Our time', 'Open when…', 'My letter', 'One last question',
]
export type Progress = {
  version: 1
  chapter: number
  unlocked: number[]
  board?: number[]
  finished?: boolean
  badges?: string[]
}
const key = 'little-universe:progress'
export const initial: Progress = { version: 1, chapter: 1, unlocked: [1] }

export function advance(state: Progress, chapter: number): Progress {
  if (chapter === 1) return initial
  const sequential = chapter === state.chapter + 1 && chapter <= chapters.length
  const shortcut = (state.chapter === 4 && chapter === 9) || (state.finished && chapter === 5)
  if (!state.unlocked.includes(chapter) && !sequential && !shortcut) return state
  if (state.chapter === 3 && chapter === 4 && !solved(state.board ?? [])) return state
  const unlocked = [...new Set([...state.unlocked, chapter])]
  if (chapter === 3 && !state.board) return { ...state, chapter, unlocked, board: shuffle() }
  return { ...state, chapter, unlocked }
}

export function load(read = () => localStorage.getItem(key)): Progress {
  try {
    const raw = read()
    if (!raw) return initial
    const p = JSON.parse(raw)
    if (p?.version !== 1 || !Array.isArray(p.unlocked) ||
        !p.unlocked.includes(1) || !p.unlocked.includes(p.chapter) ||
        !p.unlocked.every((n: number) => Number.isInteger(n) && n >= 1 && n <= chapters.length) ||
        (p.finished !== undefined && typeof p.finished !== 'boolean')) return initial
    if ((p.unlocked.includes(3) || p.board !== undefined) && !validBoard(p.board)) return initial
    if (p.unlocked.some((n: number) => {
      const previous = n === 9 ? 4 : n - 1
      return n > 1 && !p.unlocked.includes(previous)
    })) return initial
    if (p.unlocked.includes(4) && !solved(p.board)) return initial
    if (p.finished && !p.unlocked.includes(10)) return initial
    const {version,chapter,unlocked,board,finished}=p
    const badges=restore(p.badges)
    return {version,chapter,unlocked,...(board && {board}),...(finished!==undefined && {finished}),...(badges && {badges})}
  } catch { return initial }
}

export function save(state: Progress, storage: () => Pick<Storage, 'setItem' | 'removeItem'> = () => localStorage) {
  try {
    if (state.chapter === 1) storage().removeItem(key)
    else storage().setItem(key, JSON.stringify(state))
  } catch { /* Progress remains in React state in private browsing. */ }
}
