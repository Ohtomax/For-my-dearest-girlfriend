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

test('shopping cannot spend twice or overdraw the balance',()=>{
  const five=claim([],'gift')
  assert.equal(claim(five,'buy6'),five)
  const spent=claim(five,'buy1')
  assert.equal(balance(spent),0)
  assert.equal(claim(spent,'buy1'),spent)
  assert.equal(claim(spent,'buy0'),spent)
})

import { restore } from '../src/wallet.ts'
import { draw } from '../src/messages.ts'

test('invalid saved aliases cannot make the jar look full before the last draw',()=>{
  const saved=restore(['note00',...Array.from({length:99},(_,i)=>'note'+i)])!
  assert.equal(saved.length,99)
  assert.equal(draw(saved),99)
})

test('all 21 hidden hearts, gifts and 100 notes fit together in one save',()=>{
  const hearts=Array.from({length:21},(_,i)=>'heart'+(i+1))
  const saved=restore([...hearts,...Array.from({length:7},(_,i)=>'buy'+i),
    ...Array.from({length:100},(_,i)=>'note'+i),'heart21','heart22','fake'])!
  assert.equal(saved.length,128)
  assert.equal(balance(saved),133)
  assert.equal(draw(saved),undefined)
})
