import { useState } from 'react'
import { T, useT } from '../lib/i18n'

const bin = (n: number, w: number) => (n >>> 0).toString(2).slice(-w).padStart(w, '0')
const inv = (s: string) => [...s].map(c => (c === '1' ? '0' : '1')).join('')
const sp = (s: string) => s.replace(/(.{4})(?=.)/g, '$1 ')

export default function Complement() {
  const t = useT()
  const [w, setW] = useState(8)
  const [v, setV] = useState('-45')
  const [a, setA] = useState('25')
  const [b, setB] = useState('40')
  const min = -(2 ** (w - 1)), max = 2 ** (w - 1) - 1
  const n = Number(v)
  const ok = v.trim() !== '' && Number.isInteger(n) && n >= min && n <= max
  const mag = bin(Math.abs(n), w)
  const ones = inv(mag)
  const twos = bin(n, w)

  const na = Number(a), nb = Number(b)
  const ok2 = [na, nb].every(x => Number.isInteger(x) && x >= 0 && x <= max) && a !== '' && b !== ''
  const A = bin(na, w), B = bin(nb, w), Bc = bin(-nb, w)
  const rawSum = (na + ((2 ** w - nb) % 2 ** w))
  const carry = rawSum >= 2 ** w
  const R = bin(rawSum, w)
  const neg = R[0] === '1'

  return (
    <>
      <T en={<>
        <p className="lede">Computers have no minus sign. They use the leftmost bit (MSB) as the <b>sign bit</b>: 0 for positive, 1 for negative.</p>
        <div className="meth3">
          <div className="box"><h3>Sign-magnitude</h3><p>Sign bit + the value in binary. Simple, but has +0 and −0.</p><div className="ex">−5 = 1000 0101</div></div>
          <div className="box"><h3>1's complement</h3><p>Flip every bit of the positive value. Still has two zeros.</p><div className="ex">+5 = 0000 0101<br />−5 = 1111 1010</div></div>
          <div className="box"><h3>2's complement</h3><p>1's complement + 1. One zero, and subtraction becomes addition. This is what computers use.</p><div className="ex">−5 = 1111 1010 + 1<br />= 1111 1011</div></div>
        </div>
      </>} bn={<>
        <p className="lede">কম্পিউটারে মাইনাস চিহ্ন নেই। তাই সবচেয়ে বামের বিটটি (MSB) <b>চিহ্ন বিট</b> হিসেবে ব্যবহার হয়: ধনাত্মক হলে 0, ঋণাত্মক হলে 1।</p>
        <div className="meth3">
          <div className="box"><h3>চিহ্নযুক্ত মান (sign-magnitude)</h3><p>চিহ্ন বিট + মানের বাইনারি। সহজ, কিন্তু +0 ও −0 দুটোই থাকে।</p><div className="ex">−5 = 1000 0101</div></div>
          <div className="box"><h3>১ এর পূরক</h3><p>ধনাত্মক মানের প্রতিটি বিট উল্টে দাও (0↔1)। এতেও দুটি শূন্য থাকে।</p><div className="ex">+5 = 0000 0101<br />−5 = 1111 1010</div></div>
          <div className="box"><h3>২ এর পূরক</h3><p>১ এর পূরক + 1। শূন্য একটিই, আর বিয়োগকে যোগ দিয়ে করা যায়। কম্পিউটার এটিই ব্যবহার করে।</p><div className="ex">−5 = 1111 1010 + 1<br />= 1111 1011</div></div>
        </div>
      </>} />

      <div className="tool">
        <div className="tool-h">{t('Make the 2\'s complement', '২ এর পূরক বের করো')}</div>
        <div className="row" style={{ alignItems: 'end' }}>
          <div><label className="f" htmlFor="cp-v">{t('Decimal number', 'দশমিক সংখ্যা')}</label><input id="cp-v" type="text" inputMode="numeric" className={'mono-in' + (ok ? '' : ' bad')} value={v} onChange={e => setV(e.target.value.replace(/[^\d-]/g, ''))} /></div>
          <div><label className="f">{t('Bits', 'বিট')}</label><div className="pills">{[4, 8, 16].map(x => <button key={x} aria-pressed={x === w} onClick={() => setW(x)}>{x}</button>)}</div></div>
        </div>
        <p className="note">{t(`${w} bits hold ${min} to ${max}.`, `${w} বিটে ${min} থেকে ${max} পর্যন্ত রাখা যায়।`)}</p>
        {ok && (n >= 0
          ? <div className="math">+{n} = <span className="hl">{sp(twos)}</span> <span className="arrow">{t('(positive: same as plain binary, sign bit 0)', '(ধনাত্মক: সাধারণ বাইনারির মতোই, চিহ্ন বিট 0)')}</span></div>
          : <div className="stepsl">
              <div><span>1</span>{t(`Write +${-n} in ${w} bits`, `+${-n} কে ${w} বিটে লেখো`)}<b className="m">{sp(mag)}</b></div>
              <div><span>2</span>{t('Flip every bit (1\'s complement)', 'প্রতিটি বিট উল্টাও (১ এর পূরক)')}<b className="m">{sp(ones)}</b></div>
              <div><span>3</span>{t('Add 1 (2\'s complement)', '1 যোগ করো (২ এর পূরক)')}<b className="m hl">{sp(twos)}</b></div>
              <p className="note">{t(`Sign-magnitude for comparison: ${sp('1' + mag.slice(1))}`, `তুলনার জন্য sign-magnitude: ${sp('1' + mag.slice(1))}`)}</p>
            </div>)}
      </div>

      <div className="tool">
        <div className="tool-h">{t('Subtract by adding the 2\'s complement', '২ এর পূরক যোগ করে বিয়োগ')}</div>
        <div className="row" style={{ alignItems: 'end' }}>
          <div><label className="f" htmlFor="cp-a">A</label><input id="cp-a" type="text" inputMode="numeric" className="mono-in" value={a} onChange={e => setA(e.target.value.replace(/\D/g, ''))} /></div>
          <b style={{ fontSize: 24, paddingBottom: 10 }}>−</b>
          <div><label className="f" htmlFor="cp-b">B</label><input id="cp-b" type="text" inputMode="numeric" className="mono-in" value={b} onChange={e => setB(e.target.value.replace(/\D/g, ''))} /></div>
        </div>
        {!ok2 ? <p className="err">{t(`Use whole numbers from 0 to ${max}.`, `0 থেকে ${max} এর মধ্যে পূর্ণসংখ্যা দাও।`)}</p> : (
          <div className="stepsl">
            <div><span>1</span>A = {na}<b className="m">{sp(A)}</b></div>
            <div><span>2</span>{t(`2's complement of B (−${nb})`, `B এর ২ এর পূরক (−${nb})`)}<b className="m">{sp(Bc)}</b></div>
            <div><span>3</span>{t('Add them', 'দুটি যোগ করো')}<b className="m">{carry ? '1 ' : ''}{sp(R)}</b></div>
            <div><span>4</span>{carry
              ? t(`Carry out of bit ${w}: discard it. Sign bit 0, so the answer is positive.`, `${w} তম বিটের বাইরে হাতে থাকা 1 বাদ দাও। চিহ্ন বিট 0, তাই উত্তর ধনাত্মক।`)
              : t('No carry, and sign bit 1: the answer is negative, in 2\'s complement form.', 'হাতে কিছু নেই এবং চিহ্ন বিট 1: উত্তর ঋণাত্মক, ২ এর পূরক রূপে।')}
              <b className="m hl">{na - nb}</b></div>
            {neg && <p className="note">{t(`To read it: 2's complement of ${sp(R)} is ${sp(bin(nb - na, w))} = ${nb - na}, so the answer is −${nb - na}.`, `পড়ার জন্য: ${sp(R)} এর ২ এর পূরক ${sp(bin(nb - na, w))} = ${nb - na}, তাই উত্তর −${nb - na}।`)}</p>}
          </div>
        )}
      </div>

      <T en={<div className="tip">Shortcut: copy bits from the right up to and including the first 1, then flip everything to its left. 0010 1100 → 1101 0100.</div>}
         bn={<div className="tip">শর্টকাট: ডান দিক থেকে প্রথম 1 পর্যন্ত বিটগুলো যেমন আছে তেমন লেখো, তারপর বামের সব বিট উল্টে দাও। 0010 1100 → 1101 0100।</div>} />
    </>
  )
}
