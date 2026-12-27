import {useState} from 'react'
import {fmt} from '../lib/trustScore.js'
import './planner.css'

export default function Planner({lang,go,businesses,group}) {
  const t = (so,en) => lang==='so' ? so : en
  const key = 'i-aamin-plan-'+group.id
  const [saved,save] = useState(()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}})
  const [plan,setPlan] = useState(saved)
  const [steps,setSteps] = useState([])
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const labels = {
    funds:t('Kaydka waa la hubiyey','Funds checked'),
    compare:t('Ganacsiyada waa la barbar dhigay','Listings compared'),
    review:t('Hubinta dhiman waa la soo ururiyey','Missing checks identified'),
    halal:t('Xalaalnimo lama sheegin','No halal declaration'),
    funded:t('Maalgelin hore ayuu helay','Already funded in part or full'),
    area:t('Degmo kale','Outside selected area'),
    checks:t('Hubin baa dhiman','Incomplete checks'),
    score:t('Dhibcuhu 70 ma gaarin','Score below 70'),
    slow:t('Waqtiga ayuu dhaafayaa','Beyond time limit'),
    budget:t('Lacagta hartay kuma filna','Exceeds remaining budget'),
    visited:t('Booqo goobta','Visit the business'),
    records:t('Eeg buugga xisaabta','Inspect records'),
    guarantor:t('La hadal damiinka','Speak with the guarantor')
  }
  async function run(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const goal = {budget:Number(data.get('budget')),months:Number(data.get('months')),area:data.get('area'),verified:data.has('verified')}
    setBusy(true); setSteps([]); setError(''); setPlan(null)
    try {
      const res = await fetch('/api/agent',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(goal)})
      if(!res.ok) throw Error()
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
      let buffer='', result
      while(true){
        const {done,value} = await reader.read()
        if(done) break
        const lines=(buffer+value).split('\n')
        buffer=lines.pop()
        for(const line of lines){
          const event=JSON.parse(line)
          if(event.step) setSteps(old=>[...old,event.step])
          if(event.plan) result=event.plan
        }
      }
      if(!result) throw Error()
      setPlan(result)
    } catch { setError(t('Qorshaha lama diyaarin. Mar kale isku day.','Could not prepare plan. Try again.')) }
    finally { setBusy(false) }
  }
  function toggle(){
    try {
      if(plan===saved) localStorage.removeItem(key)
      else localStorage.setItem(key,JSON.stringify(plan))
      save(plan===saved ? null : plan)
    } catch {setError(t('Kaydinta qalabkan way fashilantay.','Device storage unavailable.'))}
  }
  const selected=plan?.rows.filter(r=>!r.reason)
  const skipped=plan?.rows.filter(r=>r.reason)
  return <section className="ia">
    <h2>{t('Qorshe maalgelin','Investment planner')}</h2>
    <p>{t('Haddii faa’iidada bishii 30% hoos u dhacdo, imisa bilood ayaad sugi kartaan si saamigiinnu u gaaro lacagta la geliyey?','If monthly profit falls 30%, how long can you wait for your share to equal the investment?')}</p>
    <form onSubmit={run}>
      <label>{t('Miisaaniyad ($)','Budget ($)')}<input name="budget" type="number" min="1" max="10000000" required defaultValue={saved?.goal.budget ?? 3000}/></label>
      <label>{t('Bilaha ugu badan','Max months')}<input name="months" type="number" min="1" max="120" required defaultValue={saved?.goal.months ?? 18}/></label>
      <select name="area" aria-label={t('Degmo','Area')} defaultValue={saved?.goal.area}>
        <option value="">{t('Dhammaan degmooyinka','All areas')}</option>
        {[...new Set(businesses.map(b=>b.area))].map(a=><option key={a}>{a}</option>)}
      </select>
      <label className="ia-check"><input type="checkbox" name="verified" defaultChecked={saved?.goal.verified}/>{t('Kuwa la wada hubiyey oo keliya','Fully verified only')}</label>
      <button className="btn btn-primary" disabled={busy}>{busy?t('Waan baarayaa…','Analyzing…'):t('Ii diyaari qorshe','Prepare my plan')}</button>
    </form>
    <div role="status">{steps.map(s=><p key={s}>✓ {labels[s]}</p>)}{error}</div>
    {plan && <>
      <hr/>
      <small>{plan.ai?'Gemini AI':t('Xisaab gudaha ah · AI ma shaqayn','Local calculation · No AI')} · {new Date(plan.created).toLocaleString()}</small>
      <h2>{fmt(plan.total)} · {selected.length ? t('Qorshe qabyo ah','Draft plan') : t('Wax ku habboon lama helin','No matches')}</h2>
      <p>{fmt(plan.goal.budget)} / {plan.goal.months} {t('bilood','months')} · {plan.goal.area || t('Dhammaan','All areas')} {plan.goal.verified && t('· La hubiyey','· Verified only')}</p>
      <p>{t('Kayd badbaado','Reserve')} {fmt(plan.reserve)} · {t('La heli karo','Available')} {fmt(plan.available)} · {t('Qorshaha ka dib','After plan')} {fmt(plan.available-plan.total)}</p>
      {plan.goal.budget>plan.limit && <strong>{t('Miisaaniyadda waxaan ku koobnay','Budget capped at')} {fmt(plan.limit)}</strong>}
      {selected.map(r=><article key={r.id}>
        <strong>{r.name} · {fmt(r.amount)}</strong>
        <p>{r.area} · {r.score}/100</p>
        <p>{t('Caadi','Base')} {r.months} → −30% · {r.stress} {t('bilood','months')}</p>
        {r.missing.map(k=><div key={k}>○ {labels[k]}</div>)}
        <button className="btn btn-tinted" onClick={()=>go('biz',r.id)}>{t('Eeg ganacsiga','Review business')} →</button>
      </article>)}
      <details><summary>{t('Kuwa laga reebay','Excluded')} ({skipped.length})</summary>
        {skipped.map(r=><p key={r.id}>{r.name} · {r.score}/100 — {labels[r.reason]}</p>)}
      </details>
      <p>{t('Dhibcaha ugu sarreeya ayaa horreeya (ugu yaraan 70). Saamiga hagbadda waxaa lagu qiyaasay 40%. Milkiilaha ayaa sheegay xalaalnimada. Hubiya xogta iyo heshiiska. Faa’iido lama hubo.','Highest scores first (minimum 70). Assumes a 40% profit share. Halal status is self-reported. Verify the figures and terms. Profit is uncertain.')}</p>
      <button className="btn btn-tinted" onClick={toggle}>{plan===saved?t('Ka saar qorshaha kaydsan','Remove saved draft'):saved?t('Beddel qorshaha kaydsan','Replace saved draft'):t('Ku kaydi qalabkan','Save draft on device')}</button>
    </>}
  </section>
}
