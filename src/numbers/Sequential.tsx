import { useState } from 'react'
import { T, useT } from '../lib/i18n'

function SR() {
  const t = useT()
  const [S, setS] = useState(0), [R, setR] = useState(0), [Q, setQ] = useState(0)
  const bad = S === 1 && R === 1
  const apply = (s: number, r: number) => { setS(s); setR(r); if (s && !r) setQ(1); else if (r && !s) setQ(0) }
  const state = bad ? t('Invalid (not allowed)', 'অবৈধ (নিষিদ্ধ)') : S ? t('Set: Q = 1', 'সেট: Q = 1') : R ? t('Reset: Q = 0', 'রিসেট: Q = 0') : t('No change: Q remembers', 'কোনো পরিবর্তন নেই: Q মনে রাখে')
  return (
    <div className="tool">
      <div className="tool-h">{t('SR flip-flop', 'SR ফ্লিপ-ফ্লপ')}</div>
      <div className="ff">
        <div className="col">
          <button className={'tog' + (S ? ' on' : '')} onClick={() => apply(1 - S, R)}>S = {S}</button>
          <button className={'tog' + (R ? ' on' : '')} onClick={() => apply(S, 1 - R)}>R = {R}</button>
        </div>
        <div className="ffbox"><span>S</span><span>Q</span><span>R</span><span>Q̅</span><b>SR</b></div>
        <div className="col">
          <span className={'lampb' + (Q && !bad ? ' on' : '')}>Q = {bad ? '?' : Q}</span>
          <span className={'lampb' + (!Q && !bad ? ' on' : '')}>Q̅ = {bad ? '?' : 1 - Q}</span>
        </div>
      </div>
      <p className={'verdict ' + (bad ? 'no' : 'yes')}>{state}</p>
      <p className="note">{t('Set S = 1, then back to 0: Q stays 1. That is one bit of memory.', 'S = 1 করো, তারপর আবার 0: Q তবুও 1 থাকে। এটিই এক বিট মেমোরি।')}</p>
      <table className="t tt small">
        <thead><tr><th>S</th><th>R</th><th className="strong">Q</th><th>{t('State', 'অবস্থা')}</th></tr></thead>
        <tbody>
          {[[0, 0, t('previous Q', 'আগের Q'), t('no change', 'অপরিবর্তিত')], [0, 1, '0', t('reset', 'রিসেট')], [1, 0, '1', t('set', 'সেট')], [1, 1, '?', t('invalid', 'অবৈধ')]].map((r, k) => (
            <tr key={k} className={S === r[0] && R === r[1] ? 'on' : ''}><td className="m">{r[0]}</td><td className="m">{r[1]}</td><td className="r">{r[2]}</td><td>{r[3]}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Shift() {
  const t = useT()
  const [reg, setReg] = useState([0, 0, 0, 0])
  const [din, setDin] = useState(1)
  const [log, setLog] = useState<string[]>([])
  const clock = () => { const n = [din, ...reg.slice(0, 3)]; setReg(n); setLog([n.join(''), ...log].slice(0, 6)) }
  return (
    <div className="tool">
      <div className="tool-h">{t('4-bit shift register (serial in)', '৪ বিট শিফট রেজিস্টার (সিরিয়াল ইনপুট)')}</div>
      <div className="row">
        <button className={'tog' + (din ? ' on' : '')} onClick={() => setDin(1 - din)}>{t('Input', 'ইনপুট')} = {din}</button>
        <span className="arrow">→</span>
        <div className="reg">{reg.map((b, k) => <span key={k} className={b ? 'on' : ''}><small>Q{3 - k}</small>{b}</span>)}</div>
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn" onClick={clock}>⏵ {t('Clock pulse', 'ক্লক পালস')}</button>
        <button className="btn ghost" onClick={() => { setReg([0, 0, 0, 0]); setLog([]) }}>{t('Clear', 'মুছে ফেলো')}</button>
      </div>
      {log.length > 0 && <p className="note">{t('History', 'ইতিহাস')}: {log.join(' ← ')}</p>}
    </div>
  )
}

function Counter() {
  const t = useT()
  const [n, setN] = useState(0)
  const [mod, setMod] = useState(16)
  const bits = n.toString(2).padStart(4, '0')
  return (
    <div className="tool">
      <div className="tool-h">{t('4-bit binary counter', '৪ বিট বাইনারি কাউন্টার')}</div>
      <div className="row">
        <div className="reg">{[...bits].map((b, k) => <span key={k} className={b === '1' ? 'on' : ''}><small>Q{3 - k}</small>{b}</span>)}</div>
        <span className="math">= <b>{n}</b></span>
      </div>
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn" onClick={() => setN((n + 1) % mod)}>⏵ {t('Clock pulse', 'ক্লক পালস')}</button>
        <button className="btn ghost" onClick={() => setN(0)}>{t('Reset', 'রিসেট')}</button>
        <div className="pills">
          <button aria-pressed={mod === 16} onClick={() => { setMod(16); setN(0) }}>{t('Mod-16 (0–15)', 'মড-১৬ (০–১৫)')}</button>
          <button aria-pressed={mod === 10} onClick={() => { setMod(10); setN(0) }}>{t('Decade, mod-10 (0–9)', 'ডেকেড, মড-১০ (০–৯)')}</button>
        </div>
      </div>
      <p className="note">{t('Watch Q0: it flips on every pulse. Q1 flips when Q0 goes 1 → 0, and so on. Each flip-flop divides the frequency by 2.', 'Q0 লক্ষ্য করো: প্রতি পালসে বদলায়। Q0 যখন 1 থেকে 0 হয় তখন Q1 বদলায়, এভাবে চলতে থাকে। প্রতিটি ফ্লিপ-ফ্লপ ফ্রিকোয়েন্সিকে 2 দিয়ে ভাগ করে।')}</p>
    </div>
  )
}

export default function Sequential() {
  return (
    <>
      <T en={<p className="lede">In sequential circuits the output depends on the inputs <b>and</b> on what was stored before. Their building block is the flip-flop, which stores one bit.</p>}
         bn={<p className="lede">সিকুয়েন্সিয়াল সার্কিটে আউটপুট নির্ভর করে ইনপুট <b>এবং</b> আগে সংরক্ষিত মানের উপর। এর মূল একক ফ্লিপ-ফ্লপ, যা এক বিট সংরক্ষণ করে।</p>} />
      <T en={<><h2>Flip-flop</h2><p>A circuit with two stable states (bistable multivibrator) that holds 1 bit until told to change. Made from two cross-connected NOR or NAND gates. Types: SR, JK, D and T.</p></>}
         bn={<><h2>ফ্লিপ-ফ্লপ</h2><p>দুটি স্থির অবস্থা বিশিষ্ট সার্কিট (বাইস্টেবল মাল্টিভাইব্রেটর) যা পরিবর্তনের নির্দেশ না পাওয়া পর্যন্ত ১ বিট ধরে রাখে। দুটি NOR বা NAND গেট আড়াআড়ি যুক্ত করে তৈরি। প্রকার: SR, JK, D ও T।</p></>} />
      <SR />
      <T en={<div className="meth3">
        <div className="box"><h3>JK</h3><p>Like SR, but J = K = 1 toggles Q instead of being invalid.</p></div>
        <div className="box"><h3>D (data)</h3><p>One input. On the clock pulse, Q copies D. Used in registers.</p></div>
        <div className="box"><h3>T (toggle)</h3><p>T = 1 flips Q on each clock pulse. Used in counters.</p></div>
      </div>} bn={<div className="meth3">
        <div className="box"><h3>JK</h3><p>SR এর মতো, কিন্তু J = K = 1 হলে অবৈধ না হয়ে Q উল্টে যায় (টগল)।</p></div>
        <div className="box"><h3>D (ডেটা)</h3><p>একটি ইনপুট। ক্লক পালসে Q, D এর মান নেয়। রেজিস্টারে ব্যবহৃত।</p></div>
        <div className="box"><h3>T (টগল)</h3><p>T = 1 হলে প্রতি ক্লক পালসে Q উল্টে যায়। কাউন্টারে ব্যবহৃত।</p></div>
      </div>} />
      <T en={<><h2>Register</h2><p>A group of flip-flops that stores a binary word: n flip-flops hold n bits. A <b>shift register</b> moves the bits one place on every clock pulse. Used inside the CPU to hold data and instructions.</p></>}
         bn={<><h2>রেজিস্টার</h2><p>কয়েকটি ফ্লিপ-ফ্লপের সমষ্টি যা একটি বাইনারি শব্দ সংরক্ষণ করে: n টি ফ্লিপ-ফ্লপে n বিট। <b>শিফট রেজিস্টার</b> প্রতি ক্লক পালসে বিটগুলোকে এক ঘর সরিয়ে দেয়। CPU এর ভেতরে ডেটা ও নির্দেশনা রাখতে ব্যবহৃত।</p></>} />
      <Shift />
      <T en={<><h2>Counter</h2><p>A register that counts clock pulses. n flip-flops count from 0 to 2ⁿ − 1 (mod-2ⁿ). A decade counter resets after 9. Used in digital clocks, timers and frequency dividers.</p></>}
         bn={<><h2>কাউন্টার</h2><p>যে রেজিস্টার ক্লক পালস গণনা করে। n টি ফ্লিপ-ফ্লপ 0 থেকে 2ⁿ − 1 পর্যন্ত গুনতে পারে (মড-2ⁿ)। ডেকেড কাউন্টার 9 এর পরে আবার 0 হয়। ডিজিটাল ঘড়ি, টাইমার ও ফ্রিকোয়েন্সি বিভাজকে ব্যবহৃত।</p></>} />
      <Counter />
    </>
  )
}
