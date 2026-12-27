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
    return { id:b.id, name:b.name, area:b.area, amount:b.amountNeeded, score, months, stress, missing, reason }
  }).sort((a,b) => b.score-a.score || a.stress-b.stress || a.amount-b.amount)
  for (const row of rows) {
    if (row.reason) continue
    if (row.amount > remaining) row.reason = 'budget'
    else remaining -= row.amount
  }
  return { rows, total:limit-remaining, remaining }
}

// Only aggregated figures and anonymous row numbers go to the model.
async function selectTools({ key, model, goal, execute, request }) {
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
        'You are i-aamin. Call funds and compare. If selected listings lack evidence call review. Then call finish. Use tools only.'}]},
        tools:[{functionDeclarations:Object.entries(descriptions).map(([name,description])=>({name,description}))}],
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
      if (call.name==='finish' && result.ready) return true
      parts.push({functionResponse:{name:call.name,response:result,...(call.id ? {id:call.id} : {})}})
    }
    contents.push({role:'user',parts})
  }
  return false
}

export async function runAgent({goal,savings,invested,list,key,model,emit,request=fetch}) {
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
    if (!done.has(name)) { done.add(name); emit({step:name}) }
    if (name==='funds') return funds
    const selected = plan.rows.filter(r=>!r.reason)
    return name==='compare' ? {count:list.length,total:plan.total,needsReview:selected.some(r=>r.missing.length)} :
      {checks:selected.map(r=>r.missing)}
  }
  let ai = false
  if (key) {
    try { ai = await selectTools({key,model,goal,execute,request}) }
    catch { /* Complete using the same bounded local tools. */ }
  }
  if (!ai) {
    execute('funds')
    execute('compare')
    if (!execute('finish').ready) execute('review')
  }
  return {...funds,...plan,goal,ai,created:new Date().toISOString()}
}
