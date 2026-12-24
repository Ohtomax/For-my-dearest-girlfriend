const tileIndex = (n: number) => Number.isInteger(n) && n >= 0 && n < 9
export function validBoard(board: unknown): board is number[] {
  return Array.isArray(board) && board.length === 9 && board.every(tileIndex) && new Set(board).size === 9
}

export function solved(board: number[]) {
  return board.length === 9 && board.every((tile, i) => i === tile)
}

export function shuffle() {
  const tiles = [0,1,2,3,4,5,6,7,8]
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[tiles[i], tiles[j]] = [tiles[j], tiles[i]]
  }
  return solved(tiles) ? swap(tiles, 0, 8) : tiles
}

export function swap(board: number[], from: number, to: number) {
  if (!tileIndex(from) || !tileIndex(to) || from === to) return board
  const result = [...board]
  result[from] = board[to]
  result[to] = board[from]
  return result
}
