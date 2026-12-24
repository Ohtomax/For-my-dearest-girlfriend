import test from 'node:test'
import assert from 'node:assert/strict'
import { checkDate } from '../src/dates.ts'

test('check calendar days and only unlock the exact local date', () => {
  const start = '2024-02-29'
  assert.equal(checkDate('2024-02-29', start, 0), 'match')
  assert.equal(checkDate('2023-02-29', start, 0), 'invalid')
  assert.equal(checkDate('2024-04-31', start, 1), 'invalid')
  assert.equal(checkDate('2024-02-28', start, 1), 'miss')
  assert.equal(checkDate('2024-02-28', start, 2), 'hint')
})

import { elapsed } from '../src/dates.ts'
test('calendar months clamp to month-end without drifting later anniversaries', () => {
  assert.deepEqual(elapsed('2025-01-31',new Date(2025,1,28)), [0,1,0,0,0,0])
  assert.deepEqual(elapsed('2025-01-31',new Date(2025,2,30,8,2,3)), [0,1,30,8,2,3])
  assert.deepEqual(elapsed('2024-02-29',new Date(2025,1,28)), [1,0,0,0,0,0])
  assert.deepEqual(elapsed('2025-03-08',new Date(2025,2,10)), [0,0,2,0,0,0])
})
