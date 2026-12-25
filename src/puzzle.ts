const tileIndex = (n: number) => Number.isInteger(n) && n >= 0 && n < 9
export function validBoard(board: unknown): board is number[] {
  return Array.isArray(board) && board.length === 9 && board.every(tileIndex) && new Set(board).size === 9
}

export function solved(board: number[]) {
  return [9,16].includes(board.length) && board.every((tile, i) => i === tile)
}

export function shuffle(size: 3 | 4 = 3) {
  const tiles = Array.from({ length:size*size },(_,i)=>i)
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[tiles[i], tiles[j]] = [tiles[j], tiles[i]]
  }
  return solved(tiles) ? swap(tiles, 0, 8) : tiles
}

export function swap(board: number[], from: number, to: number) {
  if (![from,to].every(i=>Number.isInteger(i) && i>=0 && i<board.length) || from === to) return board
  const result = [...board]
  result[from] = board[to]
  result[to] = board[from]
  return result
}
