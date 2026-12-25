import test from 'node:test'
import assert from 'node:assert/strict'
import { groups, messages, draw } from '../src/messages.ts'

test('all 100 love notes can be drawn once before the jar empties',()=>{
  assert.deepEqual(groups.map(group=>group.length),[25,25,20,15,15])
  assert.equal(new Set(messages).size,100)
  const seen:string[]=[]
  while(seen.length<100){
    const id=draw(seen)
    assert.ok(id!==undefined && messages[id].length>0 && !seen.includes('note'+id))
    seen.push('note'+id)
  }
  assert.equal(draw(seen),undefined)
})
