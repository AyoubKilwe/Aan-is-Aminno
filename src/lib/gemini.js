import { fmt, scoreBusiness } from './trustScore.js'

// The browser asks our Express server (/api/ai). The server holds the Gemini key,
// reads the latest data from MongoDB, and calls Gemini. If the server or Gemini
// can't be reached, a prepared answer is shown instead.

export async function askAdvisor({ group, businesses, history, question, lang = "so" }) {
  const past = history.some((m) => m.role === 'user') ? history.slice(history.findIndex((m) => m.role === 'user')) : []
  try {
    const res = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, lang, history: past.slice(-10) }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    if (!data.text) throw new Error('empty')
    return { text: data.text, offline: false }
  } catch (e) {
    console.warn('AI unavailable, using a prepared answer:', e.message)
    return { text: fallbackAnswer(question, group, businesses || [], lang), offline: true, error: true }
  }
}

// Prepared answers so the demo still works with no internet or no key.
function fallbackAnswer(question, group, businesses, lang) {
  const q = question.toLowerCase()
  if (/reserve|kaydka badbaadada/.test(q)) {
    const reserve = fmt(group.savings - Math.round(group.savings * 0.8))
    return lang === 'so'
      ? `Kaydka badbaadada waa 20% lacagta kooxda, qiyaastii ${reserve}. Wixii hore loo maalgeliyey ayaa laga jaraa lacagta kale.`
      : `The reserve is 20% of savings, about ${reserve}. Existing investments are deducted from the rest.`
  }
  const ranked = businesses
    .map((b) => ({ b, s: scoreBusiness(b) }))
    .sort((x, y) => y.s.score - x.s.score)
  if (q.includes('trust score') || q.includes('dhibcaha kalsoonida')) {
    return lang==='so' ? 'Xogta milkiilaha iyo xisaabtu waxay keeni karaan 85 dhibcood. Booqashada, hubinta buugga iyo la hadalka damiinka midkiiba waa 5 dhibcood.' : 'Owner data and calculations can contribute up to 85 points. Visiting, checking the books and speaking with the guarantor add 5 points each.'
  }
  const so = lang === 'so'

  const named = businesses.find((b) => q.includes(b.name.toLowerCase()))
  if (named) {
    const s = scoreBusiness(named)
    const warn = s.warnings.length
    return so
      ? `**${named.name}** — dhibcaha kalsoonida: ${s.score}/100.\n\n• Wuxuu u baahan yahay $${named.amountNeeded}, faa'iidadiisuna waa $${named.monthlyProfit} bishii.\n• Haddii kooxdu qaadato 40% faa'iidada, lacagtu waxay soo noqonaysaa ~${s.months} bilood.\n• ${warn ? `Waxaa jira ${warn} digniin — eeg "Sababta dhibcahan".` : 'Digniin weyn ma leh.'}\n\n**Talo:** ka hor lacagta, booqo ganacsiga, eeg buugga lacagta, oo ku bilow qayb yar oo lacagta ka mid ah.`
      : `**${named.name}** — trust score: ${s.score}/100.\n\n• Needs $${named.amountNeeded}, profit about $${named.monthlyProfit}/month.\n• At a 40% profit share, your money comes back in ~${s.months} months.\n• ${warn ? `It has ${warn} warning(s) — check "Why this score".` : 'No major warnings.'}\n\n**Tip:** visit the shop, look at the record book, and start with part of your savings, not all of it.`
  }

  if (ranked.length && /which|sarree|safe|ammaan/.test(q)) {
    const top = ranked.slice(0,2).map(({b,s}) => b.name+' · '+s.score+'/100').join('\n')
    return top+'\n'+(so ? 'Hubiya diiwaanka iyo damiinka. Dhibcuhu ma dammaanad qaadaan faa’iido.' : 'Check records and the guarantor. Scores do not guarantee profit.')
  }

  return so
    ? 'Waxaan kaa caawin karaa dhibcaha kalsoonida ama xogta ganacsiga. Qor magaca ganacsi ku jira liiska.'
    : 'I can explain trust scores or a listed business. Enter the business name.'
}
