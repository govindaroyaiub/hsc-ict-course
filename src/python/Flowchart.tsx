import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, SortGame, type L2 } from '../ict/kit'
import { outHas, PyLab } from './PyLab'
import './c.css'

type V = Record<string, number>
type Out = L2
type FNode = { id: string; k: 'term' | 'io' | 'proc' | 'dec'; x: number; y: number; w?: number; label: L2; mono?: boolean; run?: (v: V, out: Out[], inp: V) => string | null }
type FEdge = { a: string; b: string; pts: [number, number][]; lab?: L2; lp?: [number, number] }
type Chart = { key: string; name: L2; kind: L2; h: number; inputs: { k: string; label: L2; def: number; min: number; max: number; step: number }[]; nodes: FNode[]; edges: FEdge[] }

const n2 = (x: number) => Math.round(x * 100) / 100
const YES: L2 = ['Yes', 'হ্যাঁ'], NO: L2 = ['No', 'না']

const CHARTS: Chart[] = [
  {
    key: 'pass', name: ['Pass or fail', 'পাস না ফেল'], kind: ['Branch (decision)', 'শাখা (সিদ্ধান্ত)'], h: 380,
    inputs: [{ k: 'marks', label: ['ICT marks', 'ICT নম্বর'], def: 45, min: 0, max: 100, step: 1 }],
    nodes: [
      { id: 's', k: 'term', x: 180, y: 28, label: ['Start', 'শুরু'], run: () => 'i' },
      { id: 'i', k: 'io', x: 180, y: 92, label: ['Input marks', 'ইনপুট: marks'], run: (v, _o, inp) => { v.marks = inp.marks; return 'd' } },
      { id: 'd', k: 'dec', x: 180, y: 178, label: ['marks ≥ 33?', 'marks ≥ 33?'], mono: true, run: v => v.marks >= 33 ? 'p' : 'f' },
      { id: 'p', k: 'io', x: 80, y: 270, w: 130, label: ['Print "Pass"', 'প্রিন্ট "Pass"'], run: (_v, o) => { o.push(['Pass', 'Pass']); return 'e' } },
      { id: 'f', k: 'io', x: 280, y: 270, w: 130, label: ['Print "Fail"', 'প্রিন্ট "Fail"'], run: (_v, o) => { o.push(['Fail', 'Fail']); return 'e' } },
      { id: 'e', k: 'term', x: 180, y: 350, label: ['End', 'শেষ'], run: () => null }
    ],
    edges: [
      { a: 's', b: 'i', pts: [[180, 45], [180, 73]] },
      { a: 'i', b: 'd', pts: [[180, 111], [180, 144]] },
      { a: 'd', b: 'p', pts: [[110, 178], [80, 178], [80, 251]], lab: YES, lp: [92, 170] },
      { a: 'd', b: 'f', pts: [[250, 178], [280, 178], [280, 251]], lab: NO, lp: [266, 170] },
      { a: 'p', b: 'e', pts: [[80, 289], [80, 350], [125, 350]] },
      { a: 'f', b: 'e', pts: [[280, 289], [280, 350], [235, 350]] }
    ]
  },
  {
    key: 'cash', name: ['bKash cash out', 'বিকাশ ক্যাশ আউট'], kind: ['Sequence + branch', 'ক্রম + শাখা'], h: 580,
    inputs: [
      { k: 'balance', label: ['Balance (Tk)', 'ব্যালেন্স (টাকা)'], def: 5000, min: 0, max: 50000, step: 100 },
      { k: 'amount', label: ['Cash out (Tk)', 'ক্যাশ আউট (টাকা)'], def: 2000, min: 50, max: 50000, step: 50 }
    ],
    nodes: [
      { id: 's', k: 'term', x: 180, y: 28, label: ['Start', 'শুরু'], run: () => 'i' },
      { id: 'i', k: 'io', x: 180, y: 92, w: 200, label: ['Input balance, amount', 'ইনপুট: balance, amount'], run: (v, _o, inp) => { v.balance = inp.balance; v.amount = inp.amount; return 'p1' } },
      { id: 'p1', k: 'proc', x: 180, y: 160, w: 200, label: ['fee = amount × 0.0185', 'fee = amount × 0.0185'], mono: true, run: v => { v.fee = n2(v.amount * 0.0185); return 'p2' } },
      { id: 'p2', k: 'proc', x: 180, y: 226, w: 200, label: ['need = amount + fee', 'need = amount + fee'], mono: true, run: v => { v.need = n2(v.amount + v.fee); return 'd' } },
      { id: 'd', k: 'dec', x: 180, y: 312, label: ['need ≤ balance?', 'need ≤ balance?'], mono: true, run: v => v.need <= v.balance ? 'y1' : 'n1' },
      { id: 'y1', k: 'proc', x: 88, y: 405, w: 160, label: ['balance = balance−need', 'balance = balance−need'], mono: true, run: v => { v.balance = n2(v.balance - v.need); return 'y2' } },
      { id: 'y2', k: 'io', x: 88, y: 470, w: 160, label: ['Print "Done", balance', 'প্রিন্ট "Done", balance'], run: (v, o) => { o.push([`Cash out done. New balance ${v.balance} Tk`, `ক্যাশ আউট সম্পন্ন। নতুন ব্যালেন্স ${bd(v.balance)} টাকা`]); return 'e' } },
      { id: 'n1', k: 'io', x: 285, y: 405, w: 140, label: ['Print "Not enough"', 'প্রিন্ট "Not enough"'], run: (_v, o) => { o.push(['Not enough balance', 'পর্যাপ্ত ব্যালেন্স নেই']); return 'e' } },
      { id: 'e', k: 'term', x: 180, y: 550, label: ['End', 'শেষ'], run: () => null }
    ],
    edges: [
      { a: 's', b: 'i', pts: [[180, 45], [180, 73]] },
      { a: 'i', b: 'p1', pts: [[180, 111], [180, 141]] },
      { a: 'p1', b: 'p2', pts: [[180, 179], [180, 207]] },
      { a: 'p2', b: 'd', pts: [[180, 245], [180, 278]] },
      { a: 'd', b: 'y1', pts: [[110, 312], [88, 312], [88, 386]], lab: YES, lp: [96, 304] },
      { a: 'y1', b: 'y2', pts: [[88, 424], [88, 451]] },
      { a: 'y2', b: 'e', pts: [[88, 489], [88, 550], [125, 550]] },
      { a: 'd', b: 'n1', pts: [[250, 312], [285, 312], [285, 386]], lab: NO, lp: [270, 304] },
      { a: 'n1', b: 'e', pts: [[285, 424], [285, 550], [235, 550]] }
    ]
  },
  {
    key: 'dps', name: ['Savings (DPS) loop', 'সঞ্চয় (ডিপিএস) লুপ'], kind: ['Loop (repeat)', 'লুপ (পুনরাবৃত্তি)'], h: 570,
    inputs: [
      { k: 'target', label: ['Target (Tk)', 'লক্ষ্য (টাকা)'], def: 3000, min: 100, max: 10000, step: 100 },
      { k: 'deposit', label: ['Deposit per month', 'প্রতি মাসে জমা'], def: 500, min: 100, max: 5000, step: 100 }
    ],
    nodes: [
      { id: 's', k: 'term', x: 180, y: 28, label: ['Start', 'শুরু'], run: () => 'i' },
      { id: 'i', k: 'io', x: 180, y: 92, w: 200, label: ['Input target, deposit', 'ইনপুট: target, deposit'], run: (v, _o, inp) => { v.target = inp.target; v.deposit = Math.max(1, inp.deposit); return 'p' } },
      { id: 'p', k: 'proc', x: 180, y: 158, w: 200, label: ['balance = 0, month = 0', 'balance = 0, month = 0'], mono: true, run: v => { v.balance = 0; v.month = 0; return 'd' } },
      { id: 'd', k: 'dec', x: 180, y: 240, label: ['balance < target?', 'balance < target?'], mono: true, run: v => v.balance < v.target ? 'l1' : 'o' },
      { id: 'l1', k: 'proc', x: 180, y: 330, w: 200, label: ['balance = balance+deposit', 'balance = balance+deposit'], mono: true, run: v => { v.balance += v.deposit; return 'l2' } },
      { id: 'l2', k: 'proc', x: 180, y: 394, w: 200, label: ['month = month + 1', 'month = month + 1'], mono: true, run: v => { v.month += 1; return 'd' } },
      { id: 'o', k: 'io', x: 180, y: 474, w: 170, label: ['Print month', 'প্রিন্ট month'], run: (v, o) => { o.push([`Months needed: ${v.month}`, `প্রয়োজনীয় মাস: ${bd(v.month)}`]); return 'e' } },
      { id: 'e', k: 'term', x: 180, y: 540, label: ['End', 'শেষ'], run: () => null }
    ],
    edges: [
      { a: 's', b: 'i', pts: [[180, 45], [180, 73]] },
      { a: 'i', b: 'p', pts: [[180, 111], [180, 139]] },
      { a: 'p', b: 'd', pts: [[180, 177], [180, 206]] },
      { a: 'd', b: 'l1', pts: [[180, 274], [180, 311]], lab: YES, lp: [200, 296] },
      { a: 'l1', b: 'l2', pts: [[180, 349], [180, 375]] },
      { a: 'l2', b: 'd', pts: [[80, 394], [30, 394], [30, 240], [110, 240]] },
      { a: 'd', b: 'o', pts: [[250, 240], [335, 240], [335, 474], [262, 474]], lab: NO, lp: [290, 232] },
      { a: 'o', b: 'e', pts: [[180, 493], [180, 523]] }
    ]
  }
]

function Shape({ n, cls }: { n: FNode; cls: string }) {
  const t = useT()
  const w = n.w ?? (n.k === 'term' ? 110 : n.k === 'dec' ? 140 : 170)
  const h = n.k === 'dec' ? 68 : n.k === 'term' ? 34 : 38
  const { x, y } = n
  const shape = n.k === 'term' ? <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} />
    : n.k === 'proc' ? <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={3} />
      : n.k === 'io' ? <polygon points={`${x - w / 2 + 12},${y - h / 2} ${x + w / 2},${y - h / 2} ${x + w / 2 - 12},${y + h / 2} ${x - w / 2},${y + h / 2}`} />
        : <polygon points={`${x},${y - h / 2} ${x + w / 2},${y} ${x},${y + h / 2} ${x - w / 2},${y}`} />
  return <g className={'c5-n ' + cls + (n.mono ? ' m' : '')}>{shape}<text x={x} y={y + 4} textAnchor="middle">{t(n.label[0], n.label[1])}</text></g>
}

function FlowRunner() {
  const t = useT()
  const [ci, setCi] = useState(0)
  const c = CHARTS[ci]
  const byId = useMemo(() => Object.fromEntries(c.nodes.map(n => [n.id, n])), [c])
  const [inp, setInp] = useState<V>(() => Object.fromEntries(c.inputs.map(i => [i.k, i.def])))
  const [cur, setCur] = useState<string | null>('s')
  const [vars, setVars] = useState<V>({})
  const [changed, setChanged] = useState<string[]>([])
  const [out, setOut] = useState<Out[]>([])
  const [edge, setEdge] = useState<string>('')
  const [seen, setSeen] = useState<Set<string>>(new Set())
  const [play, setPlay] = useState(false)
  const [count, setCount] = useState(0)

  const reset = () => { setCur('s'); setVars({}); setChanged([]); setOut([]); setEdge(''); setSeen(new Set()); setPlay(false); setCount(0) }
  const pick = (k: number) => { setCi(k); setInp(Object.fromEntries(CHARTS[k].inputs.map(i => [i.k, i.def]))); reset() }

  const step = () => {
    if (!cur) return
    const node = byId[cur]
    const v = { ...vars }, o = [...out]
    const next = node.run ? node.run(v, o, inp) : null
    setChanged(Object.keys(v).filter(k => v[k] !== vars[k]))
    setVars(v); setOut(o)
    setSeen(new Set(seen).add(cur))
    setEdge(next ? cur + '>' + next : '')
    setCur(count > 400 ? null : next)
    setCount(count + 1)
  }
  useEffect(() => {
    if (!play) return
    if (!cur) { setPlay(false); return }
    const h = setTimeout(step, 700)
    return () => clearTimeout(h)
  })

  const node = cur ? byId[cur] : null
  return (
    <div className="tool">
      <div className="tool-h">{t('Flowchart runner: give the input, then walk through the chart step by step', 'ফ্লোচার্ট রানার: ইনপুট দাও, তারপর ধাপে ধাপে চার্টটি চালাও')}</div>
      <div className="pills">{CHARTS.map((x, k) => <button key={x.key} aria-pressed={k === ci} onClick={() => pick(k)}>{t(x.name[0], x.name[1])}</button>)}</div>
      <p className="note">{t('Type: ', 'ধরন: ')}<b>{t(c.kind[0], c.kind[1])}</b></p>
      <div className="c5-fc">
        <svg viewBox={`0 0 360 ${c.h}`} role="img" aria-label={t(c.name[0], c.name[1])}>
          <defs><marker id="c5ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="c5-ar" /></marker>
            <marker id="c5ahon" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style={{ fill: 'var(--g)' }} /></marker></defs>
          {c.edges.map((e, k) => {
            const on = edge === e.a + '>' + e.b
            return <g key={k}>
              <polyline points={e.pts.map(p => p.join(',')).join(' ')} className={'c5-e' + (on ? ' on' : '')} markerEnd={`url(#${on ? 'c5ahon' : 'c5ah'})`} />
              {e.lab && e.lp && <text x={e.lp[0]} y={e.lp[1]} textAnchor="middle" className="c5-el">{t(e.lab[0], e.lab[1])}</text>}
            </g>
          })}
          {c.nodes.map(n => <Shape key={n.id} n={n} cls={n.id === cur ? 'cur' : seen.has(n.id) ? 'seen' : ''} />)}
        </svg>
        <div className="c5-side">
          <div className="c5-inp">{c.inputs.map(i => (
            <label key={i.k}>{t(i.label[0], i.label[1])}
              <input type="number" inputMode="numeric" min={i.min} max={i.max} step={i.step} value={inp[i.k]} onChange={e => { setInp({ ...inp, [i.k]: Math.min(i.max, Math.max(i.min, +e.target.value || 0)) }); reset() }} />
            </label>))}
          </div>
          <div className="c5-row">
            <button className="btn" disabled={!cur} onClick={() => { setPlay(false); step() }}>{t('Next step', 'পরের ধাপ')} →</button>
            <button className="btn ghost" disabled={!cur} onClick={() => setPlay(!play)}>{play ? '⏸ ' + t('Pause', 'থামাও') : '▶ ' + t('Auto', 'অটো')}</button>
            <button className="btn ghost small" onClick={() => reset()}>{t('Start over', 'আবার শুরু')}</button>
          </div>
          <p>{node ? <>{t('Now at: ', 'এখন: ')}<b>{t(node.label[0], node.label[1])}</b></> : <b>{t('Finished.', 'শেষ।')}</b>}
            <span className="arrow"> · {t(`steps: ${count}`, `ধাপ: ${bd(count)}`)}</span></p>
          <div className="c5-vars">{Object.keys(vars).length ? Object.entries(vars).map(([k, v]) => <div key={k} className={changed.includes(k) ? 'ch' : ''}>{k} = {v}</div>) : <span className="arrow">{t('No variables yet.', 'এখনো কোনো ভেরিয়েবল নেই।')}</span>}</div>
          <div className="c5-con" aria-live="polite">{out.length ? out.map((o, k) => <div key={k}>{t(o[0], o[1])}</div>) : <span className="arrow">{t('Output appears here.', 'আউটপুট এখানে দেখাবে।')}</span>}</div>
        </div>
      </div>
    </div>
  )
}

const SYMS: { k: string; svg: ReactNode; t: L2; d: L2 }[] = [
  { k: 'term', svg: <rect x="8" y="12" width="94" height="26" rx="13" />, t: ['Terminal', 'টার্মিনাল'], d: ['Start / End', 'শুরু / শেষ'] },
  { k: 'io', svg: <polygon points="20,12 102,12 90,38 8,38" />, t: ['Input / Output', 'ইনপুট / আউটপুট'], d: ['Read or print data', 'ডেটা নেওয়া বা প্রিন্ট'] },
  { k: 'proc', svg: <rect x="8" y="12" width="94" height="26" />, t: ['Process', 'প্রসেস'], d: ['Calculation, assignment', 'হিসাব, মান দেওয়া'] },
  { k: 'dec', svg: <polygon points="55,4 102,25 55,46 8,25" />, t: ['Decision', 'সিদ্ধান্ত'], d: ['Yes / No question', 'হ্যাঁ / না প্রশ্ন'] },
  { k: 'flow', svg: <><line x1="8" y1="25" x2="92" y2="25" /><polygon className="ah" points="92,19 104,25 92,31" /></>, t: ['Flow line', 'ফ্লো লাইন'], d: ['Order of steps', 'ধাপের ক্রম'] },
  { k: 'con', svg: <circle cx="55" cy="25" r="16" />, t: ['Connector', 'কানেক্টর'], d: ['Joins parts of a long chart', 'বড় চার্টের অংশ জোড়া'] }
]

const shuffle = <X,>(a: X[]) => a.map(x => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map(p => p[1])

/** Tap the steps in the right order */
function OrderGame({ title, steps }: { title: L2; steps: L2[] }) {
  const t = useT()
  const [pool, setPool] = useState(() => shuffle(steps.map((_, i) => i)))
  const [ans, setAns] = useState<number[]>([])
  const done = ans.length === steps.length
  const right = ans.filter((x, i) => x === i).length
  const reset = () => { setPool(shuffle(steps.map((_, i) => i))); setAns([]) }
  return (
    <div className="tool">
      <div className="tool-h">{t(title[0], title[1])}</div>
      <div className="c5-ord">
        <div><h4>{t('Tap the steps in order', 'ধাপগুলো ক্রমানুসারে চাপো')}</h4>
          <div className="pool">{pool.filter(i => !ans.includes(i)).map(i => <button key={i} onClick={() => setAns([...ans, i])}>{t(steps[i][0], steps[i][1])}</button>)}</div>
          {done && <p className={'verdict ' + (right === steps.length ? 'yes' : 'no')}>{right === steps.length ? t('Perfect algorithm!', 'নিখুঁত অ্যালগরিদম!') : t(`${right} of ${steps.length} in the right place. Red ones are out of order.`, `${bd(steps.length)} টির মধ্যে ${bd(right)} টি সঠিক জায়গায়। লালগুলো ভুল ক্রমে।`)}</p>}
        </div>
        <div><h4>{t('Your algorithm', 'তোমার অ্যালগরিদম')}</h4>
          <ol>{ans.map((x, i) => <li key={i} className={done ? (x === i ? 'ok' : 'bad') : ''}>{t(steps[x][0], steps[x][1])}</li>)}</ol>
          <div className="c5-row">
            {ans.length > 0 && !done && <button className="btn small ghost" onClick={() => setAns(ans.slice(0, -1))}>{t('Undo', 'বাতিল')}</button>}
            {ans.length > 0 && <button className="btn small ghost" onClick={reset}>{t('Again', 'আবার')}</button>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Flowchart() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">An <b>algorithm</b> is a finite list of clear steps that solves a problem. A <b>flowchart</b> draws the same algorithm as a picture, with standard shapes joined by arrows. Programmers draw it before writing code, so mistakes are found on paper, not in the bKash app.</p>}
         bn={<p className="lede"><b>অ্যালগরিদম</b> হলো কোনো সমস্যা সমাধানের সসীম সংখ্যক সুস্পষ্ট ধাপের তালিকা। <b>ফ্লোচার্ট</b> একই অ্যালগরিদমকে ছবিতে দেখায়, নির্দিষ্ট আকৃতি ও তীর দিয়ে। প্রোগ্রামাররা কোড লেখার আগে এটি আঁকেন, যাতে ভুল ধরা পড়ে কাগজেই, বিকাশ অ্যাপে নয়।</p>} />

      <h2>{t('A good algorithm', 'ভালো অ্যালগরিদমের বৈশিষ্ট্য')}</h2>
      <Flips items={[
        { icon: '📥', t: ['Input', 'ইনপুট'], d: ['Takes zero or more values: the withdrawal amount.', 'শূন্য বা একাধিক মান নেয়: উত্তোলনের পরিমাণ।'] },
        { icon: '📤', t: ['Output', 'আউটপুট'], d: ['Gives at least one result: cash and a receipt.', 'অন্তত একটি ফল দেয়: টাকা ও রসিদ।'] },
        { icon: '🎯', t: ['Definite', 'সুনির্দিষ্ট'], d: ['Every step has one meaning. “Add some sugar” is not definite; “add 2 spoons” is.', 'প্রতিটি ধাপের একটিই অর্থ। “কিছু চিনি দাও” সুনির্দিষ্ট নয়; “২ চামচ দাও” সুনির্দিষ্ট।'] },
        { icon: '🏁', t: ['Finite', 'সসীম'], d: ['It must stop after a limited number of steps.', 'সীমিত সংখ্যক ধাপের পর অবশ্যই থামবে।'] },
        { icon: '⚙️', t: ['Effective', 'কার্যকর'], d: ['Each step is simple enough to actually do.', 'প্রতিটি ধাপ বাস্তবে করা যায় এমন সহজ।'] }
      ]} />
      <OrderGame title={['Algorithm: withdraw money from an ATM', 'অ্যালগরিদম: ATM থেকে টাকা তোলা']} steps={[
        ['Start', 'শুরু'], ['Insert the card', 'কার্ড ঢোকাও'], ['Enter the PIN', 'PIN দাও'], ['Type the amount', 'টাকার পরিমাণ লেখো'],
        ['If balance is enough, take the cash', 'ব্যালেন্স যথেষ্ট হলে টাকা নাও'], ['Take the card and receipt', 'কার্ড ও রসিদ নাও'], ['Stop', 'শেষ']
      ]} />

      <h2>{t('Flowchart symbols', 'ফ্লোচার্টের প্রতীক')}</h2>
      <div className="c5-sym">{SYMS.map(s => <div key={s.k}><svg viewBox="0 0 110 50">{s.svg}</svg><b>{t(s.t[0], s.t[1])}</b><small>{t(s.d[0], s.d[1])}</small></div>)}</div>
      <SortGame bins={[['Terminal', 'টার্মিনাল'], ['Input/Output', 'ইনপুট/আউটপুট'], ['Process', 'প্রসেস'], ['Decision', 'সিদ্ধান্ত']]} items={[
        { t: ['Is the PIN correct?', 'PIN সঠিক?'], bin: 3, why: ['A yes/no question: diamond.', 'হ্যাঁ/না প্রশ্ন: ডায়মন্ড।'] },
        { t: ['Read the SSC GPA', 'SSC GPA নাও'], bin: 1, why: ['Data comes in: parallelogram.', 'ডেটা ঢুকছে: সামান্তরিক।'] },
        { t: ['total = bangla + english + ict', 'total = bangla + english + ict'], bin: 2, why: ['A calculation: rectangle.', 'হিসাব: আয়তক্ষেত্র।'] },
        { t: ['Start', 'শুরু'], bin: 0, why: ['Rounded oval.', 'গোলাকার ডিম্বাকৃতি।'] },
        { t: ['Print the bill', 'বিল প্রিন্ট করো'], bin: 1, why: ['Output: parallelogram.', 'আউটপুট: সামান্তরিক।'] },
        { t: ['Is the traffic light red?', 'ট্রাফিক বাতি কি লাল?'], bin: 3, why: ['Two possible paths.', 'দুটি সম্ভাব্য পথ।'] },
        { t: ['fee = amount × 0.0185', 'fee = amount × 0.0185'], bin: 2, why: ['Assignment: rectangle.', 'মান দেওয়া: আয়তক্ষেত্র।'] },
        { t: ['End', 'শেষ'], bin: 0, why: ['Every flowchart ends here.', 'প্রতিটি ফ্লোচার্ট এখানে শেষ হয়।'] }
      ]} />

      <h2>{t('Run a flowchart', 'ফ্লোচার্ট চালাও')}</h2>
      <T en={<p>Flowcharts have three basic structures: <b>sequence</b> (one step after another), <b>branch</b> (a decision picks one path) and <b>loop</b> (arrows go back up, so steps repeat). Change the input and step through each chart. The yellow box is the step about to run.</p>}
         bn={<p>ফ্লোচার্টের তিনটি মূল কাঠামো: <b>ক্রম</b> (একটির পর একটি ধাপ), <b>শাখা</b> (সিদ্ধান্ত একটি পথ বেছে নেয়) ও <b>লুপ</b> (তীর উপরে ফিরে যায়, তাই ধাপগুলো বারবার হয়)। ইনপুট বদলে প্রতিটি চার্ট ধাপে ধাপে চালাও। হলুদ বাক্সটি এখন যে ধাপ চলবে।</p>} />
      <FlowRunner />
      <div className="tip">{t('Try: cash out more than your balance; set the DPS target to 1000 with deposit 500 and count how many times the loop runs.', 'চেষ্টা করো: ব্যালেন্সের চেয়ে বেশি ক্যাশ আউট করো; DPS এর লক্ষ্য ১০০০ ও জমা ৫০০ দিয়ে গুনে দেখো লুপ কতবার চলে।')}</div>

      <h2>{t('From flowchart to Python', 'ফ্লোচার্ট থেকে পাইথন')}</h2>
      <T en={<p>The pass/fail flowchart becomes four lines of Python: the parallelogram is <code>input()</code>/<code>print()</code>, the diamond is <code>if … else</code>.</p>}
         bn={<p>পাস/ফেলের ফ্লোচার্টটি পাইথনে চার লাইন: সামান্তরিক হলো <code>input()</code>/<code>print()</code>, ডায়মন্ড হলো <code>if … else</code>।</p>} />
      <PyLab id="fc-pass" height={140} stdin={'45'} starter={'marks = int(input("Marks: "))\nif marks >= 33:\n    print("Pass")\nelse:\n    print("Fail")'} tasks={[
        outHas('Run it with 45 marks.', '৪৫ নম্বর দিয়ে চালাও।', ['Pass']),
        outHas('Change the input to 25 and run again.', 'ইনপুট ২৫ করে আবার চালাও।', ['Fail']),
        { en: 'Add a branch: marks 80 or more prints "A+" (test with input 85).', bn: 'নতুন শাখা যোগ করো: ৮০ বা বেশি হলে "A+" প্রিন্ট করবে (ইনপুট ৮৫ দিয়ে পরীক্ষা করো)।', ok: (r, c) => !r.error && r.prog.includes('A+') && /80/.test(c) }
      ]} />
    </>
  )
}
