import { scoreBusiness, paybackMonths, VERIFY_CHECKS, DEFAULT_GROUP_SHARE } from '../src/lib/trustScore.js'

export function validGoal(g) {
  return g && Number.isInteger(g.budget) && g.budget > 0 && g.budget <= 1e7 &&
    Number.isInteger(g.months) && g.months >= 1 && g.months <= 120 &&
    typeof g.verified === 'boolean' && typeof g.area === 'string' && g.area.length <= 100
}

export function compare(list, goal, limit) {
  let remaining = limit
  const rows = list.map(b => {
    const { score, months } = scoreBusiness(b)
    const stress = paybackMonths(b.amountNeeded, b.monthlyProfit, DEFAULT_GROUP_SHARE, 0.3)
    const missing = VERIFY_CHECKS.filter(k => !b.verified?.[k])
    const reason = !b.halal ? 'halal' : b.raised > 0 ? 'funded' :
      goal.area && b.area !== goal.area ? 'area' : goal.verified && missing.length ? 'checks' :
      score < 70 ? 'score' : stress > goal.months ? 'slow' : null
    return { id:b.id, name:b.name, area:b.area, amount:b.amountNeeded, monthlyProfit:b.monthlyProfit, score, months, stress, missing, reason }
  }).sort((a,b) => b.score-a.score || a.stress-b.stress || a.amount-b.amount)
  for (const row of rows) {
    if (row.reason) continue
    if (row.amount > remaining) row.reason = 'budget'
    else remaining -= row.amount
  }
  return { rows, total:limit-remaining, remaining }
}

// Commentary is optional and cannot change eligibility, figures or verification status.
const finishSchema = {
  type:'OBJECT', properties:{notes:{type:'ARRAY', items:{
    type:'OBJECT', required:['index','why','question'], properties:{
      index:{type:'INTEGER'}, why:{type:'STRING'}, question:{type:'STRING'}
    }
  }}}
}

async function selectTools({ key, model, goal, execute, request, lang }) {
  const contents = [{ role:'user', parts:[{ text:JSON.stringify({
    budget:goal.budget, maxStressMonths:goal.months, verifiedOnly:goal.verified, areaFilter:!!goal.area
  }) }] }]
  const descriptions = {
    funds:'Read usable funds after reserve and existing commitments.',
    compare:'Rank listings against constraints and simulate a 30% profit decline.',
    review:'Inspect missing field checks for proposed listings.',
    finish:'Return the plan for human review.'
  }
  for (let turn=0; turn<5; turn++) {
    const response = await request('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent', {
      method:'POST', headers:{'Content-Type':'application/json','x-goog-api-key':key},
      signal:AbortSignal.timeout(10000),
      body:JSON.stringify({ contents, systemInstruction:{parts:[{text:
        'You are i-aamin. Call funds, then compare. If evidence is missing call review. Then call finish with notes for each supplied index. Use tools only. Write in '+(lang==='en'?'English':'natural Somali (Af-Soomaali)')+
        '. For why, explain that the score met the threshold and the stressed estimate fits the time limit. Missing checks are separate, not grounds for rejection. For question, ask how to verify a missing check or evidence of profit. A missing guarantor check means contact is pending. End with ?. No numbers, names, promises, investment instructions or invented facts.'}]},
        tools:[{functionDeclarations:Object.entries(descriptions).map(([name,description])=>({name,description,...(name==='finish'?{parameters:finishSchema}:{})}))}],
        toolConfig:{functionCallingConfig:{mode:'ANY'}} })
    })
    if (!response.ok) throw Error('model unavailable')
    const content = (await response.json()).candidates?.[0]?.content
    const calls = content?.parts?.map(p=>p.functionCall).filter(Boolean)
    if (!calls?.length || calls.length>4) throw Error('invalid calls')
    contents.push(content)
    const parts = []
    for (const call of calls) {
      const result = execute(call.name)
      if (call.name==='finish' && result.ready) return {notes:call.args?.notes}
      parts.push({functionResponse:{name:call.name,response:result,...(call.id ? {id:call.id} : {})}})
    }
    contents.push({role:'user',parts})
  }
  return false
}

export async function runAgent({goal,savings,invested,list,key,model,emit,request=fetch,lang='so'}) {
  const started = Date.now()
  const available = Math.max(0,Math.round(savings*0.8)-invested)
  const limit = Math.min(goal.budget,available)
  const funds = {available,limit,reserve:savings-Math.round(savings*0.8),invested}
  const done = new Set()
  let plan
  function execute(name) {
    if (name==='finish') return {ready:!!plan && (!plan.rows.some(r=>!r.reason && r.missing.length) || done.has('review'))}
    if (!['funds','compare','review'].includes(name)) throw Error('unknown tool')
    if (name!=='funds' && !done.has('funds')) return {required:'funds'}
    if (name==='review' && !plan) return {required:'compare'}
    if (name==='compare') plan ??= compare(list,goal,limit)
    if (!done.has(name)) {
      done.add(name)
      const details = name==='funds' ? {reserve:funds.reserve} : name==='compare' ? {count:list.length} :
        {missing:plan.rows.reduce((n,r)=>n+(r.reason?0:r.missing.length),0)}
      emit({step:name,...details})
    }
    if (name==='funds') return funds
    const selected = plan.rows.filter(r=>!r.reason)
    return name==='compare' ? {count:list.length,total:plan.total,needsReview:selected.some(r=>r.missing.length),
      candidates:selected.slice(0,5).map(({score,stress,missing},index)=>({index,score,stressMonths:stress,missing}))} :
      {checks:selected.map(r=>r.missing)}
  }
  let ai = false
  if (key) {
    try {
      const result = await selectTools({key,model,goal,execute,request,lang})
      ai = !!result
      const rows = plan?.rows.filter(r=>!r.reason).slice(0,5) || []
      if (Array.isArray(result?.notes)) for (const note of result.notes) {
        const row = Number.isInteger(note?.index) && rows[note.index]
        if (!row || ![note.why,note.question].every(s=>typeof s==='string' && s.trim() && s.length<=240 && !/[0-9$%<>]|https?:/i.test(s)) || !note.question.trim().endsWith('?')) continue
        row.note = {lang,why:note.why,question:note.question}
      }
    }
    catch { /* Complete using the same bounded local tools. */ }
  }
  if (!ai) {
    execute('funds')
    execute('compare')
    if (!execute('finish').ready) execute('review')
  }
  return {...funds,...plan,goal,ai,elapsed:Date.now()-started,created:new Date().toISOString()}
}
