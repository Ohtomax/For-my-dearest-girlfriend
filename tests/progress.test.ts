import test from 'node:test'
import assert from 'node:assert/strict'
import { load, save, initial, advance } from '../src/progress.ts'

test('resume valid progress and reject broken or incompatible saves', () => {
  const gift = advance(initial, 2)
  assert.equal(load(() => JSON.stringify(gift)).chapter, 2)
  for (const raw of [null, '{', 'null', '{"chapter":9}', JSON.stringify({...gift, version: 0}), JSON.stringify({...gift, chapter: 6})]) {
    assert.deepEqual(load(() => raw), initial)
  }
})

test('unavailable storage does not block the app', () => {
  assert.deepEqual(load(() => { throw new Error() }), initial)
  assert.doesNotThrow(() => save(advance(initial, 2), () => { throw new Error() }))
})

test('replay only removes story progress', () => {
  const entries = new Map([['other', 'keep']])
  const storage = () => ({
    setItem: (key: string, value: string) => entries.set(key, value),
    removeItem: (key: string) => entries.delete(key),
  })
  save(advance(initial, 2), storage)
  assert.equal(entries.size, 2)
  save(initial, storage)
  assert.deepEqual([...entries], [['other', 'keep']])
})

test('the date stays locked, then a solved puzzle leads directly to the letter and replay', () => {
  assert.equal(advance(initial, 9).chapter, 1)
  const puzzle = advance(advance(initial, 2), 3)
  assert.equal(advance(puzzle, 4).chapter, 3)
  const gallery = advance({...puzzle, board: [0,1,2,3,4,5,6,7,8]}, 4)
  const end = advance(advance(gallery, 9), 10)
  assert.equal(end.chapter, 10)
  assert.deepEqual(end.unlocked, [1,2,3,4,9,10])
  assert.deepEqual(advance(end, 1), initial)
})

test('the ending can lead into all four optional scenes and back to the letter', () => {
  const gallery = { ...initial, chapter: 4, unlocked: [1,2,3,4], board: [0,1,2,3,4,5,6,7,8] }
  const end = advance(advance(gallery, 9), 10)
  let scene = {...end, finished:true}
  for (const chapter of [5,6,7,8,9]) {
    scene = {...advance(scene, chapter), finished:true}
    assert.equal(scene.chapter, chapter)
    assert.deepEqual(load(() => JSON.stringify(scene)), scene)
  }
  assert.equal(advance(gallery, 5).chapter, 5)
})
