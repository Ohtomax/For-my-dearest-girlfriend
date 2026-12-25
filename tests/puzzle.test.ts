import test from 'node:test'
import assert from 'node:assert/strict'
import { shuffle, solved, swap, validBoard } from '../src/puzzle.ts'
import { load } from '../src/progress.ts'

const sorted = [0,1,2,3,4,5,6,7,8]
test('start with every tile exactly once, always shuffled', () => {
  for (let i = 0; i < 100; i++) {
    const tiles = shuffle()
    assert.deepEqual([...tiles].sort(), sorted)
    assert.equal(solved(tiles), false)
  }
})
test('only a valid drop swaps two pieces and completes the correct order', () => {
  const tiles = [0,1,8,3,4,5,6,7,2]
  assert.deepEqual(swap(tiles, 2, -1), tiles)
  assert.deepEqual(swap(tiles, 9, 1), tiles)
  assert.deepEqual(swap(tiles, 2, 8), sorted)
  assert.equal(solved(swap(tiles, 2, 8)), true)
  assert.equal(solved(tiles), false)
})
test('damaged tile saves cannot load an unsolvable puzzle', () => {
  const save = { version:1, chapter:3, unlocked:[1,2,3] }
  for (const board of [[0,1,2], [...sorted.slice(1),1], [...sorted.slice(1),9], null]) {
    assert.equal(validBoard(board), false)
    assert.equal(load(() => JSON.stringify({...save, board})).board, undefined)
  }
  assert.deepEqual(load(() => JSON.stringify({...save, board: sorted})).board, sorted)
})

test('bonus 4 by 4 puzzles do not change main board validation', () => {
  const tiles=shuffle(4)
  assert.equal(tiles.length,16)
  assert.equal(validBoard(tiles),false)
  assert.equal(solved(tiles),false)
  assert.equal(swap(tiles,0,15)[0],tiles[15])
  assert.equal(solved(Array.from({length:16},(_,i)=>i)),true)
})
