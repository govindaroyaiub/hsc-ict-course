import { useState } from 'react'
import { T, useT } from '../lib/i18n'

const clean = (s: string) => s.replace(/[^01]/g, '').slice(0, 16)

/** Column addition with carries */
function add(a: string, b: string) {
  const n = Math.max(a.length, b.length)
  const A = a.padStart(n, '0'), B = b.padStart(n, '0')
  const carry = Array(n + 1).fill(0), sum: number[] = Array(n).fill(0)
  for (let i = n - 1; i >= 0; i--) {
    const s = +A[i] + +B[i] + carry[i + 1]
    sum[i] = s % 2; carry[i] = s >> 1
  }
  const res = (carry[0] ? '1' : '') + sum.join('')
  return { A, B, carry, res, n }
}

/** Column subtraction with borrows (a >= b) */
function sub(a: string, b: string) {
  const n = Math.max(a.length, b.length)
  const A = a.padStart(n, '0'), B = b.padStart(n, '0')
  const borrow = Array(n + 1).fill(0), diff: number[] = Array(n).fill(0)
  for (let i = n - 1; i >= 0; i--) {
    let d = +A[i] - +B[i] - borrow[i + 1]
    if (d < 0) { d += 2; borrow[i] = 1 }
    diff[i] = d
  }
  return { A, B, borrow, res: diff.join('').replace(/^0+(?=.)/, ''), n }
}

export default function Arithmetic() {
  const t = useT()
  const [a, setA] = useState('101101')
  const [b, setB] = useState('11011')
  const [op, setOp] = useState<'+' | '-'>('+')
  const A = a || '0', B = b || '0'
  const va = parseInt(A, 2), vb = parseInt(B, 2)
  const swap = op === '-' && vb > va
  const r = op === '+' ? add(A, B) : swap ? sub(B, A) : sub(A, B)
  const marks = op === '+' ? (r as ReturnType<typeof add>).carry : (r as ReturnType<typeof sub>).borrow
  const w = r.n + 1

  return (
    <>
      <T en={<>
        <p className="lede">Binary arithmetic works like decimal, but you carry at 2 instead of 10.</p>
        <div className="grid2">
          <div className="box"><h3>Addition rules</h3><div className="ex">0 + 0 = 0<br />0 + 1 = 1<br />1 + 0 = 1<br />1 + 1 = 10 (write 0, carry 1)<br />1 + 1 + 1 = 11 (write 1, carry 1)</div></div>
          <div className="box"><h3>Subtraction rules</h3><div className="ex">0 − 0 = 0<br />1 − 0 = 1<br />1 − 1 = 0<br />0 − 1 = 1, borrow 1 from the next column (10 − 1 = 1)</div></div>
        </div>
      </>} bn={<>
        <p className="lede">বাইনারি গণিত দশমিকের মতোই, শুধু 10 এর বদলে 2 হলেই হাতে রাখতে (carry) হয়।</p>
        <div className="grid2">
          <div className="box"><h3>যোগের নিয়ম</h3><div className="ex">0 + 0 = 0<br />0 + 1 = 1<br />1 + 0 = 1<br />1 + 1 = 10 (লিখি 0, হাতে 1)<br />1 + 1 + 1 = 11 (লিখি 1, হাতে 1)</div></div>
          <div className="box"><h3>বিয়োগের নিয়ম</h3><div className="ex">0 − 0 = 0<br />1 − 0 = 1<br />1 − 1 = 0<br />0 − 1 = 1, পাশের ঘর থেকে 1 ধার (10 − 1 = 1)</div></div>
        </div>
      </>} />

      <div className="tool">
        <div className="tool-h">{t('Column calculator', 'কলাম ক্যালকুলেটর')}</div>
        <div className="row" style={{ alignItems: 'end' }}>
          <div><label className="f" htmlFor="ar-a">{t('First number', 'প্রথম সংখ্যা')}</label><input id="ar-a" type="text" className="mono-in" value={a} onChange={e => setA(clean(e.target.value))} /></div>
          <div className="pills">
            <button aria-pressed={op === '+'} onClick={() => setOp('+')}>+ {t('Add', 'যোগ')}</button>
            <button aria-pressed={op === '-'} onClick={() => setOp('-')}>− {t('Subtract', 'বিয়োগ')}</button>
          </div>
          <div><label className="f" htmlFor="ar-b">{t('Second number', 'দ্বিতীয় সংখ্যা')}</label><input id="ar-b" type="text" className="mono-in" value={b} onChange={e => setB(clean(e.target.value))} /></div>
        </div>
        {swap && <p className="tip">{t('The second number is bigger, so this shows second − first. The answer is negative: see the 2\'s complement lesson.', 'দ্বিতীয় সংখ্যাটি বড়, তাই এখানে দ্বিতীয় − প্রথম দেখানো হলো। আসল উত্তর ঋণাত্মক: ২ এর পূরক পাঠটি দেখো।')}</p>}
        <div className="scroll">
          <table className="col">
            <tbody>
              <tr className="mk"><td>{op === '+' ? t('carry', 'হাতে') : t('borrow', 'ধার')}</td>{Array.from({ length: w }, (_, k) => <td key={k}>{k === 0 ? (op === '+' && marks[0] ? '1' : '') : marks[k] ? '1' : ''}</td>)}</tr>
              <tr><td></td><td></td>{[...r.A].map((c, k) => <td key={k}>{c}</td>)}</tr>
              <tr><td></td><td>{op === '+' ? '+' : '−'}</td>{[...r.B].map((c, k) => <td key={k}>{c}</td>)}</tr>
              <tr className="sum"><td></td>{(op === '+' ? r.res.padStart(w, ' ') : r.res.padStart(w, ' ')).split('').map((c, k) => <td key={k}>{c.trim()}</td>)}</tr>
            </tbody>
          </table>
        </div>
        <p className="math">
          {swap ? `${B} − ${A}` : `${A} ${op === '+' ? '+' : '−'} ${B}`} = <span className="hl">{r.res}<sub>2</sub></span>
          <span className="arrow"> {t('check in decimal', 'দশমিকে যাচাই')}: {swap ? `${vb} − ${va}` : `${va} ${op === '+' ? '+' : '−'} ${vb}`} = {parseInt(r.res, 2)}</span>
        </p>
      </div>
    </>
  )
}
