import assert from 'node:assert/strict'
import {test} from 'node:test'
import {balance, claim} from '../src/wallet.ts'
import {load,advance,initial} from '../src/progress.ts'

test('unique rewards survive reload and reset only on replay',()=>{
  const gift=claim([], 'gift')
  const badges=claim(claim(gift,'gift'),'puzzle')
  assert.equal(balance(badges),20)
  assert.equal(balance(claim(badges,'invalid')),20)
  const saved={...advance(initial,2),badges}
  assert.deepEqual(load(()=>JSON.stringify(saved)).badges,badges)
  assert.deepEqual(advance(saved,1),initial)
  assert.equal(load(()=>JSON.stringify({...saved,badges:{}})).chapter,2)
  assert.equal(load(()=>JSON.stringify({...saved,badges:{}})).badges,undefined)
})
