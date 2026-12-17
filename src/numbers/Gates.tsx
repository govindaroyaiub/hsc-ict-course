import { useMemo, useState } from 'react'
import { T, useT } from '../lib/i18n'
import { GateShape, outX, type GateType } from '../components/Gate'
import { Circuit } from '../components/Gate'
import { gateFn } from '../components/Net'
import { parse, show, vars } from '../lib/logic'

const GATES: { type: GateType; eq: string; en: string; bn: string }[] = [
  { type: 'AND', eq: 'Y = A.B', en: 'Output is 1 only when all inputs are 1.', bn: 'সব ইনপুট 1 হলেই কেবল আউটপুট 1।' },
  { type: 'OR', eq: 'Y = A + B', en: 'Output is 1 when any input is 1.', bn: 'যেকোনো একটি ইনপুট 1 হলেই আউটপুট 1।' },
  { type: 'NOT', eq: 'Y = A̅', en: 'One input; the output is its opposite. Also called an inverter.', bn: 'একটি ইনপুট; আউটপুট তার বিপরীত। একে ইনভার্টারও বলে।' },
  { type: 'NAND', eq: "Y = (A.B)'", en: 'AND followed by NOT. Output is 0 only when all inputs are 1.', bn: 'AND এর পরে NOT। সব ইনপুট 1 হলেই কেবল আউটপুট 0।' },
  { type: 'NOR', eq: "Y = (A + B)'", en: 'OR followed by NOT. Output is 1 only when all inputs are 0.', bn: 'OR এর পরে NOT। সব ইনপুট 0 হলেই কেবল আউটপুট 1।' },
  { type: 'XOR', eq: 'Y = A ⊕ B = A̅B + AB̅', en: 'Output is 1 when the inputs are different (odd number of 1s).', bn: 'ইনপুট দুটি ভিন্ন হলে আউটপুট 1 (বিজোড় সংখ্যক 1)।' },
  { type: 'XNOR', eq: "Y = (A ⊕ B)' = A̅B̅ + AB", en: 'Output is 1 when the inputs are the same. Used to compare bits.', bn: 'ইনপুট দুটি একই হলে আউটপুট 1। বিট তুলনায় ব্যবহৃত।' }
]

function GateCard({ g }: { g: (typeof GATES)[number] }) {
  const t = useT()
  const one = g.type === 'NOT'
  const [a, setA] = useState(1), [b, setB] = useState(0)
  const ins = one ? [a] : [a, b]
  const y = gateFn(g.type, ins)
  const ox = 50 + outX(g.type)
  return (
    <div className="gcard">
      <div className="ghead"><h3>{g.type}</h3><span className="m">{g.eq}</span></div>
      <svg className="circuit" width="100%" viewBox="0 0 190 70" style={{ maxWidth: 260 }}>
        {(one ? [35] : [25, 45]).map((py, i) => <path key={i} className={'wire' + (ins[i] ? ' on' : '')} d={`M14,${py} H${52 + (g.type.includes('OR') ? 3 : 0)}`} />)}
        <GateShape type={g.type} x={50} y={15} h={40} on={!!y} />
        <path className={'wire' + (y ? ' on' : '')} d={`M${ox},35 H${ox + 22}`} />
        <circle className={'lamp' + (y ? ' on' : '')} cx={ox + 34} cy={35} r={12} />
        <text x={ox + 34} y={40} textAnchor="middle" className="lampt">{y}</text>
      </svg>
      <div className="row">
        <button className={'tog' + (a ? ' on' : '')} onClick={() => setA(1 - a)}>A = {a}</button>
        {!one && <button className={'tog' + (b ? ' on' : '')} onClick={() => setB(1 - b)}>B = {b}</button>}
      </div>
      <p className="note">{t(g.en, g.bn)}</p>
      <table className="t tt small">
        <thead><tr><th>A</th>{!one && <th>B</th>}<th className="strong">Y</th></tr></thead>
        <tbody>{(one ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]).map((r, k) => (
          <tr key={k} className={r[0] === a && (one || r[1] === b) ? 'on' : ''}>{r.map((v, j) => <td key={j} className="m">{v}</td>)}<td className="r">{gateFn(g.type, r)}</td></tr>
        ))}</tbody>
      </table>
    </div>
  )
}

const PRACTICE = ["A.B + C'", "(A + B)'.C", "A'.B + A.B'", "(A.B)' + C", "A.(B + C)", "(A + B).(A' + C)"]

export default function Gates() {
  const t = useT()
  const [src, setSrc] = useState("A.B + B'.C")
  const [env, setEnv] = useState<Record<string, number>>({ A: 1, B: 0, C: 1 })
  const p = useMemo(() => { try { return { a: parse(src) } } catch (e) { return { err: (e as Error).message } } }, [src])
  const [pi, setPi] = useState(0)
  const [reveal, setReveal] = useState(false)
  const pa = parse(PRACTICE[pi])
  const [penv, setPenv] = useState<Record<string, number>>({ A: 0, B: 0, C: 0 })

  return (
    <>
      <T en={<p className="lede">A logic gate is an electronic circuit that takes one or more binary inputs and gives one output by a fixed rule. AND, OR and NOT are the <b>basic gates</b>; every other gate can be made from them.</p>}
         bn={<p className="lede">লজিক গেট হলো এমন একটি ইলেকট্রনিক সার্কিট যা এক বা একাধিক বাইনারি ইনপুট নিয়ে নির্দিষ্ট নিয়মে একটি আউটপুট দেয়। AND, OR ও NOT হলো <b>মৌলিক গেট</b>; অন্য সব গেট এগুলো দিয়েই তৈরি করা যায়।</p>} />
      <p className="note">{t('Tap A and B on each gate to try every row of its truth table.', 'প্রতিটি গেটে A ও B চেপে সত্যক সারণির সব সারি পরীক্ষা করো।')}</p>
      <div className="gcards">{GATES.map(g => <GateCard key={g.type} g={g} />)}</div>

      <h2>{t('All gates at a glance', 'সব গেট এক নজরে')}</h2>
      <div className="scroll">
        <table className="t tt">
          <thead><tr><th>A</th><th>B</th>{GATES.filter(g => g.type !== 'NOT').map(g => <th key={g.type}>{g.type}</th>)}<th>NOT A</th></tr></thead>
          <tbody>{[[0, 0], [0, 1], [1, 0], [1, 1]].map((r, k) => <tr key={k}><td className="m">{r[0]}</td><td className="m">{r[1]}</td>{GATES.filter(g => g.type !== 'NOT').map(g => <td key={g.type} className="r">{gateFn(g.type, r)}</td>)}<td className="r">{1 - r[0]}</td></tr>)}</tbody>
        </table>
      </div>

      <h2>{t('Equation → circuit', 'সমীকরণ থেকে সার্কিট')}</h2>
      <p>{t('Type an equation and its circuit is drawn. Tap the inputs on the left to switch them.', 'সমীকরণ লেখো, সার্কিট আঁকা হয়ে যাবে। বামের ইনপুটে চাপ দিয়ে মান বদলাও।')}</p>
      <div className="tool">
        <input className="exin" type="text" value={src} onChange={e => setSrc(e.target.value)} aria-label={t('Equation', 'সমীকরণ')} />
        {p.err ? <p className="err">{t('Cannot read that: ', 'বুঝতে পারছি না: ') + p.err}</p> : (
          <>
            <p className="math">Y = {show(p.a!)}</p>
            <Circuit ast={p.a!} env={env} onToggle={v => setEnv({ ...env, [v]: env[v] ? 0 : 1 })} />
            <div className="row">{vars(p.a!).map(v => <button key={v} className={'tog' + (env[v] ? ' on' : '')} onClick={() => setEnv({ ...env, [v]: env[v] ? 0 : 1 })}>{v} = {env[v] ? 1 : 0}</button>)}</div>
          </>
        )}
      </div>

      <h2>{t('Circuit → equation', 'সার্কিট থেকে সমীকরণ')}</h2>
      <p>{t('Read from the inputs toward the output, writing each gate\'s output on its wire. Try it, then check.', 'ইনপুট থেকে আউটপুটের দিকে পড়ো, প্রতিটি গেটের আউটপুট তার তারে লিখে যাও। নিজে চেষ্টা করো, তারপর মিলিয়ে নাও।')}</p>
      <div className="tool">
        <Circuit ast={pa} env={penv} onToggle={v => setPenv({ ...penv, [v]: penv[v] ? 0 : 1 })} />
        <div className="row">
          <button className="btn" onClick={() => setReveal(!reveal)}>{reveal ? t('Hide answer', 'উত্তর লুকাও') : t('Show answer', 'উত্তর দেখাও')}</button>
          <button className="btn ghost" onClick={() => { setPi((pi + 1) % PRACTICE.length); setReveal(false) }}>{t('Next circuit', 'পরের সার্কিট')}</button>
          {reveal && <span className="math hl">Y = {show(pa)}</span>}
        </div>
      </div>
    </>
  )
}
