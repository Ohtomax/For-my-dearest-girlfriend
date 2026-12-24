import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import { photos, memories } from '../src/content.ts'

test('the gift, puzzle, six memories and ending use all nine documented slots in order', () => {
  const guide = readFileSync('public/photos/README.md', 'utf8')
  const names = guide.match(/\d{2}-[a-z]+\.jpg/g)
  assert.equal(new Set(names).size, 9)
  assert.deepEqual([photos.kiss, photos.puzzle, ...memories.map(m => m.photo), photos.finale], names)
  assert.ok(memories.every(m => m.caption && m.note))
})
