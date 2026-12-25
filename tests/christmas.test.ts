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
