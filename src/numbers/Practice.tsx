import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useT } from '../lib/i18n'
import { load, save } from '../lib/store'
import { evaluate, parse, show } from '../lib/logic'
import { rnd } from '../lib/num'

type Q = { en: string; bn: string; ans: string; norm?: (s: string) => string; topic: string; link: string }
const strip = (s: string) => s.toUpperCase().replace(/[\s_]/g, '').replace(/^0+(?=[0-9A-F])/, '')
const raw = (s: string) => s.toUpperCase().replace(/[\s_]/g, '')
const sub = (b: number) => String.fromCharCode(...String(b).split('').map(d => 0x2080 + +d))

const GEN: (() => Q)[] = [
  () => { const n = rnd(20, 255); return { en: `Convert ${n}${sub(10)} to binary.`, bn: `${n}${sub(10)} কে বাইনারিতে রূপান্তর করো।`, ans: n.toString(2), topic: 'convert', link: 'convert' } },
  () => { const n = rnd(20, 255); return { en: `Convert ${n.toString(2)}${sub(2)} to decimal.`, bn: `${n.toString(2)}${sub(2)} কে দশমিকে রূপান্তর করো।`, ans: String(n), topic: 'convert', link: 'convert' } },
  () => { const n = rnd(16, 4095), h = n.toString(16).toUpperCase(); return { en: `Convert ${h}${sub(16)} to binary.`, bn: `${h}${sub(16)} কে বাইনারিতে রূপান্তর করো।`, ans: n.toString(2), topic: 'convert', link: 'convert' } },
  () => { const n = rnd(16, 1023); return { en: `Convert ${n.toString(2)}${sub(2)} to hexadecimal.`, bn: `${n.toString(2)}${sub(2)} কে হেক্সাডেসিমালে রূপান্তর করো।`, ans: n.toString(16).toUpperCase(), topic: 'convert', link: 'convert' } },
  () => { const n = rnd(8, 511); return { en: `Convert ${n.toString(8)}${sub(8)} to decimal.`, bn: `${n.toString(8)}${sub(8)} কে দশমিকে রূপান্তর করো।`, ans: String(n), topic: 'convert', link: 'convert' } },
  () => { const n = rnd(30, 999); return { en: `Convert ${n}${sub(10)} to hexadecimal.`, bn: `${n}${sub(10)} কে হেক্সাডেসিমালে রূপান্তর করো।`, ans: n.toString(16).toUpperCase(), topic: 'convert', link: 'convert' } },
  () => { const i = rnd(2, 40), f = [0.5, 0.25, 0.75, 0.125, 0.375, 0.625, 0.875][rnd(0, 6)], v = i + f; return { en: `Convert ${v}${sub(10)} to binary.`, bn: `${v}${sub(10)} কে বাইনারিতে রূপান্তর করো।`, ans: i.toString(2) + '.' + f.toString(2).slice(2), topic: 'convert', link: 'convert' } },
  () => { const n = rnd(1, 127); return { en: `Write −${n} in 8-bit 2's complement.`, bn: `−${n} কে ৮ বিটের ২ এর পূরক আকারে লেখো।`, ans: ((256 - n) & 255).toString(2).padStart(8, '0'), norm: raw, topic: 'complement', link: 'complement' } },
  () => { const a = rnd(5, 63), b = rnd(5, 63); return { en: `Add ${a.toString(2)}${sub(2)} + ${b.toString(2)}${sub(2)}.`, bn: `${a.toString(2)}${sub(2)} + ${b.toString(2)}${sub(2)} যোগ করো।`, ans: (a + b).toString(2), topic: 'arithmetic', link: 'arithmetic' } },
  () => { const a = rnd(20, 63), b = rnd(3, a - 1); return { en: `Subtract ${a.toString(2)}${sub(2)} − ${b.toString(2)}${sub(2)}.`, bn: `${a.toString(2)}${sub(2)} − ${b.toString(2)}${sub(2)} বিয়োগ করো।`, ans: (a - b).toString(2), topic: 'arithmetic', link: 'arithmetic' } },
  () => {
    const ex = ["A.B + C'", "(A + B)'.C", "A'.B + A.B'", "(A.B)' + C", "A.(B + C')", "(A + B).(A' + C)"][rnd(0, 5)]
    const env = { A: rnd(0, 1), B: rnd(0, 1), C: rnd(0, 1) }, a = parse(ex)
    return { en: `If A = ${env.A}, B = ${env.B}, C = ${env.C}, what is Y = ${show(a)} ?`, bn: `A = ${env.A}, B = ${env.B}, C = ${env.C} হলে Y = ${show(a)} এর মান কত?`, ans: String(evaluate(a, env)), topic: 'boolean', link: 'truth' }
  },
  () => { const c = String.fromCharCode(rnd(0, 1) ? rnd(65, 90) : rnd(97, 122)); return { en: `What is the ASCII code (decimal) of "${c}"?`, bn: `"${c}" এর ASCII কোড (দশমিকে) কত?`, ans: String(c.charCodeAt(0)), topic: 'codes', link: 'codes' } },
  () => { const g = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'][rnd(0, 5)], a = rnd(0, 1), b = rnd(0, 1); const y = { AND: a & b, OR: a | b, NAND: 1 - (a & b), NOR: 1 - (a | b), XOR: a ^ b, XNOR: 1 - (a ^ b) }[g]!; return { en: `Output of a ${g} gate with inputs ${a} and ${b}?`, bn: `${a} ও ${b} ইনপুট দিলে ${g} গেটের আউটপুট কত?`, ans: String(y), topic: 'gates', link: 'gates' } }
]

type Score = { right: number; total: number; best: number }

export default function Practice() {
  const t = useT()
  const [q, setQ] = useState<Q>(() => GEN[rnd(0, GEN.length - 1)]())
  const [a, setA] = useState('')
  const [res, setRes] = useState<null | boolean>(null)
  const [streak, setStreak] = useState(0)
  const [sc, setSc] = useState<Score>(() => load<Score>('practice.numbers', { right: 0, total: 0, best: 0 }))

  function check() {
    if (res !== null || !a.trim()) return
    const n = q.norm ?? strip
    const ok = n(a) === n(q.ans)
    const st = ok ? streak + 1 : 0
    const s = { right: sc.right + (ok ? 1 : 0), total: sc.total + 1, best: Math.max(sc.best, st) }
    setRes(ok); setStreak(st); setSc(s); save('practice.numbers', s)
  }
  function next() { setQ(GEN[rnd(0, GEN.length - 1)]()); setA(''); setRes(null) }

  return (
    <>
      <p className="lede">{t('Endless random questions from the whole chapter. Solve on paper, type the answer, check.', 'পুরো অধ্যায় থেকে অসীম সংখ্যক এলোমেলো প্রশ্ন। খাতায় সমাধান করো, উত্তর লেখো, যাচাই করো।')}</p>
      <div className="tool quiz">
        <div className="qtext">{t(q.en, q.bn)}</div>
        <form className="row" onSubmit={e => { e.preventDefault(); if (res === null) check(); else next() }}>
          <input className="exin" type="text" value={a} onChange={e => setA(e.target.value)} aria-label={t('Your answer', 'তোমার উত্তর')} autoComplete="off" autoFocus readOnly={res !== null} />
          {res === null ? <button className="btn" type="submit">{t('Check', 'যাচাই')}</button> : <button className="btn" type="submit">{t('Next question', 'পরের প্রশ্ন')} →</button>}
          {res === null && <button className="btn ghost" type="button" onClick={next}>{t('Skip', 'বাদ দাও')}</button>}
        </form>
        {res !== null && (
          <div className={'verdict ' + (res ? 'yes' : 'no')}>
            {res ? t('Correct!', 'সঠিক!') : t(`Not quite. Answer: ${q.ans}`, `হয়নি। উত্তর: ${q.ans}`)}
            {!res && <> · <Link to={`/numbers/${q.link}`}>{t('Review the lesson', 'পাঠটি আবার দেখো')}</Link></>}
          </div>
        )}
        <div className="scores">
          <div><b>{streak}</b><span>{t('streak', 'টানা সঠিক')}</span></div>
          <div><b>{sc.right}/{sc.total}</b><span>{t('all time', 'মোট')}</span></div>
          <div><b>{sc.best}</b><span>{t('best streak', 'সেরা ধারা')}</span></div>
        </div>
      </div>
    </>
  )
}
