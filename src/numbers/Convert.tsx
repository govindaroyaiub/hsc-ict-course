import { useState, type ReactNode } from 'react'
import { T, useT } from '../lib/i18n'
import {
  BASES, D, NAME, allOk, bitsPer, chunk, clean, firstBad, fmtNum, fracDigits, intStr,
  padLeft, padRight, parseInt, parseNum, ratStr, sup, type Num
} from '../lib/num'

export const Sb = ({ b }: { b: number }) => <sub>{b}</sub>
type TT = (en: string, bn: string) => string
const dig = (g: string) => D[Number(parseInt(g, 2))]

export default function Convert() {
  const t = useT()
  const [raw, setRaw] = useState('25.625')
  const [from, setFrom] = useState(10)
  const [to, setTo] = useState(2)

  const c = clean(raw)
  const ok = (c.i.length > 0 || c.f.length > 0) && allOk(c.i, from) && allOk(c.f, from) && raw.split('.').length <= 2
  const bad = firstBad(c.i + c.f, from)
  const x = ok ? parseNum(c.i, c.f, from) : null
  const name = (b: number) => t(NAME[b][0], NAME[b][1])

  function onInput(v: string) {
    setRaw(v)
    const k = clean(v)
    if (k.base) { setFrom(k.base); if (to === k.base) setTo(k.base === 10 ? 2 : 10) }
  }
  function pickFrom(b: number) {
    if (x) setRaw(fmtNum(x, b).s)
    setFrom(b)
    if (to === b) setTo(b === 10 ? 2 : 10)
  }
  function flip(p: number) {
    if (!x) return
    setRaw(intStr(x.int ^ (1n << BigInt(p)), from) + (c.f ? '.' + c.f : ''))
  }

  return (
    <>
      <p><T en="Every number system here is positional: a digit's value depends on its place. The base tells how many digits exist and what each place is worth."
            bn="এখানের প্রতিটি সংখ্যা পদ্ধতি স্থানীয় মান নির্ভর: কোনো অঙ্কের মান তার অবস্থানের উপর নির্ভর করে। ভিত্তি (base) বলে দেয় কতগুলো অঙ্ক আছে এবং প্রতিটি স্থানের মান কত।" /></p>

      <div className="tool">
        <div className="tool-h">{t('Converter with full working', 'ধাপে ধাপে রূপান্তর')}</div>
        <div className="grid2">
          <div>
            <label className="f" htmlFor="cv-num">{t('Number (fractions allowed, e.g. 25.625)', 'সংখ্যা (ভগ্নাংশও চলবে, যেমন 25.625)')}</label>
            <input id="cv-num" className={'big' + (ok ? '' : ' bad')} type="text" value={raw} onChange={e => onInput(e.target.value)} autoComplete="off" spellCheck={false} />
            <div className="err">{ok ? '' : raw.trim()
              ? t(`"${bad ?? '.'}" is not allowed in ${NAME[from][0].toLowerCase()} (digits: ${D.slice(0, from).split('').join(' ')})`, `${NAME[from][1]} পদ্ধতিতে "${bad ?? '.'}" চলবে না (অঙ্ক: ${D.slice(0, from).split('').join(' ')})`)
              : t('Type a number', 'একটি সংখ্যা লেখো')}</div>
            <label className="f">{t('Written in', 'যে পদ্ধতিতে লেখা')}</label>
            <div className="pills">
              {BASES.map(b => <button key={b} aria-pressed={b === from} onClick={() => pickFrom(b)}>{name(b)} ({b})</button>)}
            </div>
            {x && <Bits n={x.int} onFlip={flip} />}
          </div>
          <div>
            <div className="res">
              {x && BASES.map(b => {
                const r = fmtNum(x, b)
                return (
                  <button key={b} className={'card' + (b === from ? ' src' : '') + (b === to ? ' to' : '')} aria-pressed={b === to} onClick={() => setTo(b)}>
                    <b>{name(b)}{b === from ? t(' · input', ' · ইনপুট') : ''}</b>
                    <span className="m">{r.s}{r.exact ? '' : '…'}<Sb b={b} /></span>
                  </button>
                )
              })}
            </div>
            <p className="note" style={{ marginTop: 10 }}>{t('Tap a card to see how to get that answer.', 'যে উত্তরের নিয়ম দেখতে চাও সেই কার্ডে চাপো।')}</p>
          </div>
        </div>
        {x && <div className="steps">{steps(c.i || '0', c.f, from, to, x, t)}</div>}
      </div>

      <HexChart />
      <Methods />
      <Ref015 />
    </>
  )
}

function steps(i: string, f: string, from: number, to: number, x: Num, t: TT): ReactNode {
  if (from === to) return <p>{t('Pick a different card to see the working.', 'নিয়ম দেখতে অন্য একটি কার্ড বেছে নাও।')}</p>
  if (to === 10) return <ToDecimal i={i} f={f} b={from} x={x} t={t} />
  if (from === 10) return <FromDecimal x={x} b={to} t={t} />
  if (from === 2) return <FromBinary i={i} f={f} b={to} t={t} />
  if (to === 2) return <ToBinary i={i} f={f} b={from} t={t} />
  return (
    <>
      <p className="tip">{t(`${NAME[from][0]} → ${NAME[to][0].toLowerCase()}: go through binary.`, `${NAME[from][1]} থেকে ${NAME[to][1]}: বাইনারির মাধ্যমে রূপান্তর করো।`)}</p>
      <ToBinary i={i} f={f} b={from} t={t} />
      <FromBinary i={intStr(x.int, 2)} f={fmtNum(x, 2, 64).frac} b={to} t={t} />
    </>
  )
}

function ToDecimal({ i, f, b, x, t }: { i: string; f: string; b: number; x: Num; t: TT }) {
  const ds = [...i].map((c, k) => ({ d: D.indexOf(c), p: i.length - 1 - k })).concat([...f].map((c, k) => ({ d: D.indexOf(c), p: -(k + 1) })))
  const B = BigInt(b)
  const w = (p: number) => (p >= 0 ? (B ** BigInt(p)).toString() : ratStr(1n, B ** BigInt(-p)))
  const v = (d: number, p: number) => (p >= 0 ? (BigInt(d) * B ** BigInt(p)).toString() : ratStr(BigInt(d), B ** BigInt(-p)))
  return (
    <>
      <h3>{t(`${NAME[b][0]} → decimal: place value method`, `${NAME[b][1]} থেকে দশমিক: স্থানীয় মান পদ্ধতি`)}</h3>
      <p>{t(`Multiply each digit by ${b} to the power of its position (0 just left of the point, negative after it), then add.`, `প্রতিটি অঙ্ককে তার অবস্থানের ঘাত অনুযায়ী ${b} দিয়ে গুণ করো (বিন্দুর ঠিক বামে ঘাত 0, ডানে ঋণাত্মক), তারপর যোগ করো।`)}</p>
      <div className="math">
        {i}{f && '.' + f}<Sb b={b} /> = {ds.map(d => `${d.d}×${b}${sup(d.p)}`).join(' + ')}<br />
        = {ds.map(d => `${d.d}×${w(d.p)}`).join(' + ')} <span className="arrow">{t('(work out each power)', '(প্রতিটি ঘাতের মান)')}</span><br />
        = {ds.map(d => v(d.d, d.p)).join(' + ')} <span className="arrow">{t('(multiply)', '(গুণফল)')}</span><br />
        = <span className="hl">{fmtNum(x, 10, 40).s}<Sb b={10} /></span>
      </div>
    </>
  )
}

function FromDecimal({ x, b, t }: { x: Num; b: number; t: TT }) {
  const rows: { q: bigint; nq: bigint; r: bigint }[] = []
  let q = x.int
  while (q > 0n && rows.length < 80) { const r = q % BigInt(b), nq = q / BigInt(b); rows.push({ q, nq, r }); q = nq }
  const fr = fracDigits(x.fn, x.fd, b, 10)
  const res = fmtNum(x, b, 10)
  return (
    <>
      <h3>{t(`Integer part: divide by ${b} repeatedly`, `পূর্ণ অংশ: বারবার ${b} দিয়ে ভাগ`)}</h3>
      <p>{t('Note each remainder until the quotient is 0. Read the remainders from bottom to top.', 'ভাগফল 0 না হওয়া পর্যন্ত ভাগশেষ লিখে যাও। ভাগশেষগুলো নিচ থেকে উপরে পড়ো।')}</p>
      <div className="scroll">
        <table className="t">
          <thead><tr><th>{t('Number', 'সংখ্যা')}</th><th></th><th>{t('Quotient', 'ভাগফল')}</th><th>{t('Remainder', 'ভাগশেষ')}</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td className="m">0</td><td></td><td className="m">0</td><td className="r">0</td></tr>}
            {rows.map((r, k) => <tr key={k}><td className="m">{r.q.toString()}</td><td className="m">÷ {b}</td><td className="m">{r.nq.toString()}</td><td className="r">{r.r.toString()}{b === 16 && r.r > 9n ? ` = ${D[Number(r.r)]}` : ''}</td></tr>)}
          </tbody>
        </table>
      </div>
      <div className="math"><span className="arrow">{t('read upward ↑', 'নিচ থেকে উপরে ↑')}</span> {x.int.toString()}<Sb b={10} /> = <b>{intStr(x.int, b)}<Sb b={b} /></b></div>
      {x.fn > 0n && <>
        <h3>{t(`Fraction part: multiply by ${b} repeatedly`, `ভগ্নাংশ অংশ: বারবার ${b} দিয়ে গুণ`)}</h3>
        <p>{t('The whole-number part of each product is the next digit; keep multiplying what is left after the point. Read from top to bottom.', 'প্রতিটি গুণফলের পূর্ণ অংশটি পরবর্তী অঙ্ক; বিন্দুর পরের অংশ নিয়ে আবার গুণ করো। উপর থেকে নিচে পড়ো।')}</p>
        <div className="scroll">
          <table className="t">
            <thead><tr><th>{t('Fraction', 'ভগ্নাংশ')}</th><th></th><th>{t('Product', 'গুণফল')}</th><th>{t('Digit', 'অঙ্ক')}</th></tr></thead>
            <tbody>{fr.rows.map((r, k) => <tr key={k}><td className="m">{ratStr(r.before, x.fd)}</td><td className="m">× {b}</td><td className="m">{ratStr(r.prod, x.fd)}</td><td className="r">{D[r.digit]}</td></tr>)}</tbody>
          </table>
        </div>
        {!fr.exact && <p className="tip">{t('This fraction never reaches 0 in this base, so we stop after 10 digits. Exams usually ask for 4 to 6 places.', 'এই ভগ্নাংশ এই পদ্ধতিতে কখনো 0 হয় না, তাই 10 অঙ্কের পর থামানো হয়েছে। পরীক্ষায় সাধারণত 4 থেকে 6 ঘর চাওয়া হয়।')}</p>}
        <div className="math"><span className="arrow">{t('read downward ↓', 'উপর থেকে নিচে ↓')}</span> {ratStr(x.fn, x.fd)}<Sb b={10} /> = <b>0.{fr.digits}{fr.exact ? '' : '…'}<Sb b={b} /></b></div>
      </>}
      <div className="math" style={{ marginTop: 10 }}>{t('Answer', 'উত্তর')}: <span className="hl">{res.s}{res.exact ? '' : '…'}<Sb b={b} /></span></div>
    </>
  )
}

type Chip = { top: string; bottom: string; small?: string }
function Chips({ items }: { items: Chip[] }) {
  return (
    <div className="chips">
      {items.map((g, k) => g.top === '.'
        ? <div key={k} className="chip dot"><span className="d">.</span></div>
        : <div key={k} className="chip"><span className="m">{g.top}</span><span className="d">{g.bottom}</span>{g.small && <small>{g.small}</small>}</div>)}
    </div>
  )
}

function ToBinary({ i, f, b, t }: { i: string; f: string; b: number; t: TT }) {
  const k = bitsPer(b)
  const ex = (c: string) => D.indexOf(c).toString(2).padStart(k, '0')
  const gi = [...i].map(ex), gf = [...f].map(ex)
  const items: Chip[] = [...i].map(c => ({ top: c, bottom: ex(c), small: String(D.indexOf(c)) }))
  if (f) items.push({ top: '.', bottom: '' }, ...[...f].map(c => ({ top: c, bottom: ex(c), small: String(D.indexOf(c)) })))
  const ip = gi.join(''), short = ip.replace(/^0+(?=.)/, '') + (f ? '.' + gf.join('') : '')
  const lead = ip.length - ip.replace(/^0+(?=.)/, '').length
  return (
    <>
      <h3>{t(`${NAME[b][0]} → binary: write each digit as ${k} bits`, `${NAME[b][1]} থেকে বাইনারি: প্রতিটি অঙ্ককে ${k} বিটে লেখো`)}</h3>
      <p>{t(`${b} = 2${sup(k)}, so every ${NAME[b][0].toLowerCase()} digit is exactly ${k} bits.`, `${b} = 2${sup(k)}, তাই প্রতিটি ${NAME[b][1]} অঙ্ক ঠিক ${k} বিট।`)}</p>
      <Chips items={items} />
      <div className="math">= <span className="hl">{gi.join(' ')}{f && ' . ' + gf.join(' ')}<Sb b={2} /></span>
        {lead > 0 && <span className="arrow"> {t(`(${lead} leading zero${lead > 1 ? 's' : ''} kept; same value as ${short})`, `(সামনের ${lead} টি শূন্য রাখা হয়েছে; মান ${short} এর সমান)`)}</span>}
      </div>
    </>
  )
}

function FromBinary({ i, f, b, t }: { i: string; f: string; b: number; t: TT }) {
  const k = bitsPer(b)
  const pi = padLeft(i, k), pf = f ? padRight(f, k) : ''
  const gi = chunk(pi, k), gf = chunk(pf, k)
  const items: Chip[] = gi.map(g => ({ top: g, bottom: dig(g), small: String(Number(parseInt(g, 2))) }))
  if (f) items.push({ top: '.', bottom: '' }, ...gf.map(g => ({ top: g, bottom: dig(g), small: String(Number(parseInt(g, 2))) })))
  const ans = gi.map(dig).join('').replace(/^0+(?=.)/, '') + (f ? '.' + gf.map(dig).join('') : '')
  const added = pi.length - i.length + pf.length - f.length
  return (
    <>
      <h3>{t(`Binary → ${NAME[b][0].toLowerCase()}: groups of ${k}`, `বাইনারি থেকে ${NAME[b][1]}: ${k} বিট করে গ্রুপ`)}</h3>
      <p>{t(`Group the integer part from the point leftward and the fraction part from the point rightward. Pad the outer ends with zeros${added ? ` (${added} added here)` : ''}, then swap each group for its digit.`, `বিন্দু থেকে বামে পূর্ণ অংশ এবং বিন্দু থেকে ডানে ভগ্নাংশ অংশ গ্রুপ করো। বাইরের প্রান্তে শূন্য বসিয়ে গ্রুপ পূর্ণ করো${added ? ` (এখানে ${added} টি)` : ''}, তারপর প্রতিটি গ্রুপকে একটি অঙ্কে বদলাও।`)}</p>
      <Chips items={items} />
      <div className="math">{i}{f && '.' + f}<Sb b={2} /> = <span className="hl">{ans}<Sb b={b} /></span></div>
    </>
  )
}

function Bits({ n, onFlip }: { n: bigint; onFlip: (p: number) => void }) {
  const t = useT()
  let s = n.toString(2)
  const len = Math.max(8, Math.ceil(s.length / 4) * 4)
  if (len > 32) return null
  s = s.padStart(len, '0')
  return (
    <>
      <p className="note" style={{ marginTop: 16 }}>{t('Integer part as bits. Tap a bit to flip it.', 'পূর্ণ অংশের বিট। কোনো বিটে চাপ দিলে তা বদলাবে।')}</p>
      <div className="bits">
        {[...s].map((c, k) => {
          const p = len - 1 - k
          return (
            <span key={k} className="bitw">
              {k > 0 && k % 4 === 0 && <span className="nib" />}
              <button className={'bit' + (c === '1' ? ' on' : '')} onClick={() => onFlip(p)} aria-label={`bit ${p} = ${c}`}>
                <span className="m">{c}</span><small>{p <= 12 ? 2 ** p : '2' + sup(p)}</small>
              </button>
            </span>
          )
        })}
      </div>
    </>
  )
}

function HexChart() {
  const t = useT()
  return (
    <>
      <h2>{t('Hex letters A to F', 'হেক্সাডেসিমালের A থেকে F')}</h2>
      <p>{t('After 9, hex uses letters. Each is a 4-bit pattern; the highlighted bits add up to its value with weights 8 4 2 1.', '9 এর পরে হেক্সাডেসিমালে অক্ষর ব্যবহার হয়। প্রতিটি অক্ষর ৪ বিটের; হাইলাইট করা বিটগুলোর ওজন (8 4 2 1) যোগ করলে মান পাওয়া যায়।')}</p>
      <div className="hexg">
        {[10, 11, 12, 13, 14, 15].map(v => {
          const b = v.toString(2)
          return (
            <div key={v} className="hx">
              <span className="L">{D[v]}</span>
              <span className="dv">= {v}</span>
              <div className="bb">{[...b].map((c, k) => <span key={k} className={c === '1' ? 'on' : ''}>{c}</span>)}</div>
              <div className="ww"><span>8</span><span>4</span><span>2</span><span>1</span></div>
              <div className="sum">{[8, 4, 2, 1].filter((_, k) => b[k] === '1').join(' + ')}</div>
            </div>
          )
        })}
      </div>
    </>
  )
}

function Methods() {
  return (
    <T
      en={<>
        <h2>The methods in one place</h2>
        <div className="meth3">
          <div className="box"><h3>Any base → decimal</h3><p>Multiply each digit by base<sup>position</sup> and add. Positions after the point are −1, −2, …</p><div className="ex">101.11₂ = 4+0+1+0.5+0.25 = 5.75</div></div>
          <div className="box"><h3>Decimal → any base</h3><p>Integer: divide repeatedly, remainders read upward. Fraction: multiply repeatedly, integer parts read downward.</p><div className="ex">25 → 11001₂<br />0.625 → 0.101₂</div></div>
          <div className="box"><h3>Binary ↔ octal / hex</h3><p>Groups of 3 bits (octal) or 4 bits (hex), counted outward from the point. Octal ↔ hex goes through binary.</p><div className="ex">11001.101₂<br />= 31.5₈ = 19.A₁₆</div></div>
        </div>
      </>}
      bn={<>
        <h2>সব নিয়ম এক নজরে</h2>
        <div className="meth3">
          <div className="box"><h3>যেকোনো পদ্ধতি → দশমিক</h3><p>প্রতিটি অঙ্ককে ভিত্তি<sup>অবস্থান</sup> দিয়ে গুণ করে যোগ। বিন্দুর পরের অবস্থান −1, −2, …</p><div className="ex">101.11₂ = 4+0+1+0.5+0.25 = 5.75</div></div>
          <div className="box"><h3>দশমিক → যেকোনো পদ্ধতি</h3><p>পূর্ণ অংশ: বারবার ভাগ, ভাগশেষ নিচ থেকে উপরে। ভগ্নাংশ: বারবার গুণ, পূর্ণ অংশ উপর থেকে নিচে।</p><div className="ex">25 → 11001₂<br />0.625 → 0.101₂</div></div>
          <div className="box"><h3>বাইনারি ↔ অক্টাল / হেক্সা</h3><p>বিন্দু থেকে দুই দিকে ৩ বিট (অক্টাল) বা ৪ বিট (হেক্সা) করে গ্রুপ। অক্টাল ↔ হেক্সা বাইনারির মাধ্যমে।</p><div className="ex">11001.101₂<br />= 31.5₈ = 19.A₁₆</div></div>
        </div>
      </>}
    />
  )
}

function Ref015() {
  const t = useT()
  return (
    <>
      <h2>{t('The 0–15 table', '০ থেকে ১৫ এর সারণি')}</h2>
      <p>{t('Memorise this and grouping becomes instant.', 'এটি মুখস্থ থাকলে গ্রুপিং খুব দ্রুত হয়।')}</p>
      <div className="scroll">
        <table className="t">
          <thead><tr><th>{t('Decimal', 'দশমিক')}</th><th>{t('Binary', 'বাইনারি')}</th><th>{t('Octal', 'অক্টাল')}</th><th>{t('Hex', 'হেক্সা')}</th></tr></thead>
          <tbody>{Array.from({ length: 16 }, (_, k) => <tr key={k}><td className="m">{k}</td><td className="m">{k.toString(2).padStart(4, '0')}</td><td className="m">{k.toString(8)}</td><td className="r">{D[k]}</td></tr>)}</tbody>
        </table>
      </div>
    </>
  )
}
