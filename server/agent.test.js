import test from 'node:test'
import assert from 'node:assert/strict'
import {runAgent,validGoal} from './agent.js'
import {SEED_BUSINESSES as list} from '../src/data/businesses.js'
const goal={budget:3000,months:18,area:'Wadajir',verified:false}
const run=(opts={})=>runAgent({goal,savings:5000,invested:0,list,emit:()=>{},...opts})

test('reject bad goals',()=>{
  assert.ok(validGoal(goal))
  for(const change of [{months:0},{budget:-1},{budget:1.2},{area:{}},{verified:'true'}])
    assert.ok(!validGoal({...goal,...change}))
})
test('protect reserve and prior investments',async()=>{
  const p=await run({invested:2600})
  assert.equal(p.reserve,1000)
  assert.equal(p.limit,1400)
  assert.equal(p.total,0)
})
test('profit stress and missing evidence',async()=>{
  const p=await run()
  const r=p.rows.find(r=>!r.reason)
  assert.deepEqual([r.name,r.score,r.months,r.stress,r.missing],['Nasra Tailoring',95,9,12,['guarantor']])
  assert.equal(p.total,1500)
  assert.equal(p.ai,false)
})
test('respect all filters',async()=>{
  for(const change of [{verified:true},{months:11},{area:'Unknown'}])
    assert.equal((await run({goal:{...goal,...change}})).total,0)
  for(const change of [{halal:false},{raised:1},{monthlyProfit:0}])
    assert.equal((await run({list:[{...list[0],...change}]})).total,0)
})
test('simulated Gemini loop requires evidence review before completion',async()=>{
  const steps=[],calls=['funds','compare','finish','review','finish']
  const request=async(url,options)=>{
    assert.ok(!options.body.includes('Nasra'))
    return {ok:true,json:async()=>({candidates:[{content:{role:'model',parts:[{functionCall:{name:calls.shift()}}]}}]})}
  }
  const p=await run({key:'test',request,emit:e=>steps.push(e.step)})
  assert.equal(p.ai,true)
  assert.deepEqual(steps,['funds','compare','review'])
  assert.equal(calls.length,0)
})
test('model failure falls back to the same budget rules',async()=>{
  const p=await run({key:'test',request:async()=>({ok:false})})
  assert.equal(p.ai,false)
  assert.equal(p.total,1500)
})

test('activity reports real counts and only selected anonymous rows receive commentary',async()=>{
  const events=[]
  const calls=['funds','compare','review','finish']
  const note={index:0,why:'The timeline fits.',question:'Can we contact the guarantor?'}
  const request=async(_,opts)=>{
    assert.ok(!opts.body.includes('Nasra'))
    const functionCall={name:calls.shift(),args:{notes:[note,{...note,why:'Guaranteed $500'}]}}
    return {ok:true,json:async()=>({candidates:[{content:{role:'model',parts:[{functionCall}]}}]})}
  }
  const p=await run({key:'test',lang:'en',request,emit:e=>events.push(e)})
  assert.deepEqual(events,[{step:'funds',reserve:1000},{step:'compare',count:list.length},{step:'review',missing:1}])
  assert.equal(p.elapsed>=0,true)
  assert.deepEqual(p.rows.find(r=>!r.reason).note,{lang:'en',why:note.why,question:note.question})
  assert.equal(p.rows.some(r=>r.reason && r.note),false)
  assert.equal(p.total,1500)
})
