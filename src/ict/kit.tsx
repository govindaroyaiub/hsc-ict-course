import { useState, type ReactNode } from 'react'
import { useT } from '../lib/i18n'
import { load, save } from '../lib/store'

export type L2 = [string, string]

/** Bangla digits */
export const bd = (n: number | string) => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[+d])

/** Tap-to-sort game: each card gets one of the bins */
export function SortGame({ bins, items }: { bins: L2[]; items: { t: L2; bin: number; why: L2 }[] }) {
  const t = useT()
  const [ans, setAns] = useState<Record<number, number>>({})
  const right = items.filter((it, k) => ans[k] === it.bin).length
  const n = Object.keys(ans).length
  return (
    <div className="sortg">
      <div className="sg-score">{t(`${right} of ${n} right`, `${bd(n)} টির মধ্যে ${bd(right)} টি সঠিক`)}{n > 0 && <button className="btn small ghost" onClick={() => setAns({})}>{t('Again', 'আবার')}</button>}</div>
      <div className="sg-items">
        {items.map((it, k) => {
          const a = ans[k]
          const done = a !== undefined
          return (
            <div key={k} className={'sg-card' + (done ? (a === it.bin ? ' ok' : ' bad') : '')}>
              <p>{t(it.t[0], it.t[1])}</p>
              {!done
                ? <div className="sg-btns">{bins.map((b, j) => <button key={j} className={'sgb k' + j} onClick={() => setAns({ ...ans, [k]: j })}>{t(b[0], b[1])}</button>)}</div>
                : <small>{a === it.bin ? '✓ ' : '✗ ' + t(bins[it.bin][0], bins[it.bin][1]) + ': '}{t(it.why[0], it.why[1])}</small>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Flip cards: front title, back detail */
export function Flips({ items }: { items: { icon: string; t: L2; d: L2 }[] }) {
  const t = useT()
  const [open, setOpen] = useState<Record<number, boolean>>({})
  return (
    <div className="flips">
      {items.map((it, k) => (
        <button key={k} className={'flip' + (open[k] ? ' open' : '')} onClick={() => setOpen({ ...open, [k]: !open[k] })} aria-expanded={!!open[k]}>
          <span className="fi">{it.icon}</span>
          <b>{t(it.t[0], it.t[1])}</b>
          {open[k] ? <span className="fd">{t(it.d[0], it.d[1])}</span> : <span className="fh">{t('Tap to see', 'চাপ দিয়ে দেখো')}</span>}
        </button>
      ))}
    </div>
  )
}

/** "What would you do?" scenarios */
export function Scenarios({ items }: { items: { q: L2; opts: { t: L2; good: boolean; fb: L2 }[] }[] }) {
  const t = useT()
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  if (i >= items.length) return (
    <div className="scn done"><b>{t(`You made ${score} of ${items.length} good choices.`, `${bd(items.length)} টির মধ্যে ${bd(score)} টি সঠিক সিদ্ধান্ত নিয়েছ।`)}</b>
      <button className="btn" onClick={() => { setI(0); setPick(null); setScore(0) }}>{t('Play again', 'আবার খেলো')}</button></div>
  )
  const it = items[i]
  return (
    <div className="scn">
      <div className="scn-n">{t(`Situation ${i + 1} of ${items.length}`, `পরিস্থিতি ${bd(i + 1)} / ${bd(items.length)}`)}</div>
      <p className="scn-q">{t(it.q[0], it.q[1])}</p>
      <div className="scn-opts">
        {it.opts.map((o, k) => (
          <button key={k} disabled={pick !== null} className={pick === null ? '' : o.good ? 'good' : k === pick ? 'bad' : 'dim'}
            onClick={() => { setPick(k); if (o.good) setScore(score + 1) }}>{t(o.t[0], o.t[1])}</button>
        ))}
      </div>
      {pick !== null && <>
        <p className={'verdict ' + (it.opts[pick].good ? 'yes' : 'no')}>{t(it.opts[pick].fb[0], it.opts[pick].fb[1])}</p>
        <button className="btn" onClick={() => { setI(i + 1); setPick(null) }}>{t('Next', 'পরেরটি')} →</button>
      </>}
    </div>
  )
}

export type MCQ = { q: L2; o: L2[]; a: number; why: L2 }

const shuffle = <T,>(a: T[]) => a.map(x => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map(p => p[1])

/** Multiple-choice practice from a bank */
export function McqQuiz({ bank, id }: { bank: MCQ[]; id: string }) {
  const t = useT()
  const [order, setOrder] = useState(() => shuffle(bank.map((_, k) => k)))
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [right, setRight] = useState(0)
  const [best, setBest] = useState(() => load<number>('mcq.' + id, 0))
  const N = order.length
  if (i >= N) {
    return (
      <div className="tool quiz">
        <div className="qtext">{t(`Score: ${right} / ${N}`, `স্কোর: ${bd(right)} / ${bd(N)}`)}</div>
        <p>{t(`Best: ${best} / ${N}`, `সেরা: ${bd(best)} / ${bd(N)}`)}</p>
        <button className="btn" onClick={() => { setOrder(shuffle(bank.map((_, k) => k))); setI(0); setPick(null); setRight(0) }}>{t('Try again', 'আবার চেষ্টা করো')}</button>
      </div>
    )
  }
  const m = bank[order[i]]
  const choose = (k: number) => {
    if (pick !== null) return
    setPick(k)
    if (k === m.a) {
      const r = right + 1; setRight(r)
      if (i === N - 1 && r > best) { setBest(r); save('mcq.' + id, r) }
    } else if (i === N - 1 && right > best) { setBest(right); save('mcq.' + id, right) }
  }
  return (
    <div className="tool quiz">
      <div className="mcq-top"><span>{t(`Question ${i + 1} of ${N}`, `প্রশ্ন ${bd(i + 1)} / ${bd(N)}`)}</span><span>{t(`Score ${right}`, `স্কোর ${bd(right)}`)}</span></div>
      <div className="bar"><i style={{ width: `${(i / N) * 100}%` }} /></div>
      <div className="qtext">{t(m.q[0], m.q[1])}</div>
      <div className="mcq-opts">
        {m.o.map((o, k) => (
          <button key={k} disabled={pick !== null} onClick={() => choose(k)}
            className={pick === null ? '' : k === m.a ? 'good' : k === pick ? 'bad' : 'dim'}>
            <span>{'কখগঘ'[k]}</span>{t(o[0], o[1])}
          </button>
        ))}
      </div>
      {pick !== null && <>
        <p className={'verdict ' + (pick === m.a ? 'yes' : 'no')}>{pick === m.a ? t('Correct. ', 'সঠিক। ') : t('Not quite. ', 'হয়নি। ')}{t(m.why[0], m.why[1])}</p>
        <button className="btn" onClick={() => { setI(i + 1); setPick(null) }}>{i === N - 1 ? t('See score', 'স্কোর দেখো') : t('Next', 'পরেরটি') + ' →'}</button>
      </>}
    </div>
  )
}

