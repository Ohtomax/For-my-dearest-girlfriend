import { test } from 'node:test'
import assert from 'node:assert/strict'
import { story } from '../src/content.ts'
import { checkDate, elapsed } from '../src/dates.ts'

test('Gre’s Christmas gift unlocks on the anniversary and counts from local midnight', () => {
  assert.match(story.greeting, /Christmas.*Babi/)
  assert.equal(checkDate('2026-10-21',story.start,0),'match')
  for (const date of ['2024-02-14','2026-07-09']) assert.equal(checkDate(date,story.start,0),'miss')
  assert.deepEqual(elapsed(story.start,new Date(2026,11,25)),[0,2,4,0,0,0])
})

import { memories, quiz, reasons, notes } from '../src/content.ts'
test('six captions and three quiz reveals tell the right story', () => {
  assert.match(memories[0].note,/July 9/)
  assert.equal(memories[4].caption,'October 21')
  assert.deepEqual(quiz.map(item => item.answers[0]),['Tinder','Wesly','Gre'])
})
test('five iris reasons and six envelopes are personal', () => {
  assert.equal(reasons.length,5)
  assert.match(reasons[0], /luto/)
  assert.equal(notes.length,6)
  assert.match(notes[2][1],/Makikinig/)
})
test('the Christmas letter is signed by Wesly', () => {
  assert.match(story.letter.join(' '), /clicky games/)
  assert.match(story.signature,/Wesly/)
})
