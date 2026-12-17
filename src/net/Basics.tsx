import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { useTick } from '../ict/tick'
import { SortGame, bd } from '../ict/kit'

const PARTS: { k: string; en: string; bn: string; dEn: string; dBn: string }[] = [
  { k: 'src', en: 'Source', bn: 'উৎস', dEn: 'Where the data is created: a person typing a message.', dBn: 'যেখানে ডেটা তৈরি হয়: মেসেজ টাইপ করা মানুষটি।' },
  { k: 'tx', en: 'Sender', bn: 'প্রেরক', dEn: 'Device that turns data into signals: phone, computer, modem.', dBn: 'যে যন্ত্র ডেটাকে সংকেতে রূপান্তর করে: ফোন, কম্পিউটার, মডেম।' },
  { k: 'med', en: 'Medium', bn: 'মাধ্যম', dEn: 'The path the signal travels: cable, fibre, radio waves.', dBn: 'যে পথে সংকেত যায়: তার, ফাইবার, রেডিও তরঙ্গ।' },
  { k: 'rx', en: 'Receiver', bn: 'প্রাপক', dEn: 'Device that turns signals back into data.', dBn: 'যে যন্ত্র সংকেতকে আবার ডেটায় রূপান্তর করে।' },
  { k: 'dst', en: 'Destination', bn: 'গন্তব্য', dEn: 'The person or program that finally uses the data.', dBn: 'যে মানুষ বা প্রোগ্রাম শেষ পর্যন্ত ডেটা ব্যবহার করে।' }
]

function Flow() {
  const t = useT()
  const tick = useTick(50)
  const [sel, setSel] = useState(2)
  const x = 40 + ((tick * 6) % 640)
  return (
    <div className="tool">
      <div className="tool-h">{t('Five parts of data communication', 'ডেটা কমিউনিকেশনের পাঁচটি উপাদান')}</div>
      <svg viewBox="0 0 720 150" className="flow-svg">
        <path d="M60 70 H660" className="fl-line" />
        <path d="M290 70 H430" className="fl-med" />
        {PARTS.map((p, k) => {
          const cx = 60 + k * 150
          return (
            <g key={p.k} className={'fl-node' + (k === sel ? ' on' : '')} onClick={() => setSel(k)} transform={`translate(${cx} 70)`}>
              <circle r="30" />
              <text y="6" textAnchor="middle" className="fl-ic">{['🧑', '📱', '〰️', '💻', '🧑‍💼'][k]}</text>
              <text y="56" textAnchor="middle" className="fl-lab">{t(p.en, p.bn)}</text>
            </g>
          )
        })}
        <g transform={`translate(${x} 70)`}><rect x="-14" y="-9" width="28" height="18" rx="4" className="fl-pkt" /><text y="4" textAnchor="middle" className="fl-pt">Hi</text></g>
        <text x="360" y="22" textAnchor="middle" className="fl-proto">{t('Protocol: the rules both sides agree on', 'প্রোটোকল: দুই পক্ষের মানা নিয়ম')}</text>
      </svg>
      <p className="math"><span className="hl">{t(PARTS[sel].en, PARTS[sel].bn)}</span> <span className="arrow">{t(PARTS[sel].dEn, PARTS[sel].dBn)}</span></p>
    </div>
  )
}

const BANDS = [
  { bps: 300, en: 'Narrow band', bn: 'ন্যারো ব্যান্ড', rEn: '45–300 bps. Telegraph.', rBn: '৪৫–৩০০ bps। টেলিগ্রাফ।' },
  { bps: 9600, en: 'Voice band', bn: 'ভয়েস ব্যান্ড', rEn: 'Up to 9,600 bps. Telephone lines.', rBn: '৯,৬০০ bps পর্যন্ত। টেলিফোন লাইন।' },
  { bps: 10e6, en: 'Broadband (10 Mbps)', bn: 'ব্রডব্যান্ড (১০ Mbps)', rEn: '1 Mbps and above. Home internet, fibre, 4G.', rBn: '১ Mbps বা তার বেশি। বাসার ইন্টারনেট, ফাইবার, 4G।' },
  { bps: 100e6, en: 'Broadband (100 Mbps)', bn: 'ব্রডব্যান্ড (১০০ Mbps)', rEn: 'Fast fibre connection.', rBn: 'দ্রুত ফাইবার সংযোগ।' }
]
const FILES = [{ en: 'A text message (1 KB)', bn: 'একটি মেসেজ (১ KB)', b: 8e3 }, { en: 'A photo (3 MB)', bn: 'একটি ছবি (৩ MB)', b: 24e6 }, { en: 'A movie (1 GB)', bn: 'একটি সিনেমা (১ GB)', b: 8e9 }]
function fmt(sec: number, bn: boolean) {
  const u: [number, string, string][] = [[31536000, 'years', 'বছর'], [86400, 'days', 'দিন'], [3600, 'hours', 'ঘণ্টা'], [60, 'minutes', 'মিনিট'], [1, 'seconds', 'সেকেন্ড']]
  for (const [s, e, b] of u) if (sec >= s) { const v = sec / s; const n = v >= 10 ? Math.round(v) : Math.round(v * 10) / 10; return bn ? `${bd(n)} ${b}` : `${n} ${e}` }
  return bn ? `${bd(Math.round(sec * 1000))} মিলিসেকেন্ড` : `${Math.round(sec * 1000)} ms`
}

function Bandwidth() {
  const t = useT()
  const bn = t('e', 'b') === 'b'
  const [f, setF] = useState(1)
  return (
    <div className="tool">
      <div className="tool-h">{t('Bandwidth: how long does it take?', 'ব্যান্ডউইথ: কত সময় লাগবে?')}</div>
      <div className="pills">{FILES.map((x, k) => <button key={k} aria-pressed={k === f} onClick={() => setF(k)}>{t(x.en, x.bn)}</button>)}</div>
      <div className="bw">
        {BANDS.map((b, k) => {
          const sec = FILES[f].b / b.bps
          const w = Math.max(2, Math.min(100, (Math.log10(sec * 1000 + 1) / Math.log10(FILES[2].b / 300 * 1000)) * 100))
          return (
            <div key={k} className="bw-row">
              <div><b>{t(b.en, b.bn)}</b><small>{t(b.rEn, b.rBn)}</small></div>
              <div className="race-track"><i style={{ width: `${w}%`, transitionDuration: '.4s' }} /></div>
              <span className="bw-t">{fmt(sec, bn)}</span>
            </div>
          )
        })}
      </div>
      <p className="note">{t('Bandwidth (data transfer rate) is how many bits travel per second: bps. 1 byte = 8 bits, so time = file size × 8 ÷ bps.', 'ব্যান্ডউইথ (ডেটা ট্রান্সফার রেট) হলো প্রতি সেকেন্ডে কত বিট যায়: bps। ১ বাইট = ৮ বিট, তাই সময় = ফাইলের আকার × ৮ ÷ bps।')}</p>
    </div>
  )
}

const bits8 = (c: string) => c.charCodeAt(0).toString(2).padStart(8, '0').slice(-8)

function Methods() {
  const t = useT()
  const [txt, setTxt] = useState('HSC')
  const [m, setM] = useState<0 | 1 | 2>(0)
  const chars = [...txt.slice(0, 6)].filter(c => c.charCodeAt(0) < 256)
  const data = chars.length * 8
  const total = m === 0 ? chars.length * 10 : m === 1 ? data + 16 : data
  return (
    <div className="tool">
      <div className="tool-h">{t('Transmission methods: see the bits on the wire', 'ট্রান্সমিশন পদ্ধতি: তারে বিটগুলো দেখো')}</div>
      <div className="row">
        <label className="fld"><span>{t('Text', 'লেখা')}</span><input value={txt} maxLength={6} onChange={e => setTxt(e.target.value)} style={{ textTransform: 'none' }} /></label>
        <div className="pills">{[['Asynchronous', 'অ্যাসিনক্রোনাস'], ['Synchronous', 'সিনক্রোনাস'], ['Isochronous', 'আইসোক্রোনাস']].map(([a, b], k) => <button key={k} aria-pressed={m === k} onClick={() => setM(k as 0 | 1 | 2)}>{t(a, b)}</button>)}</div>
      </div>
      <div className="wire">
        {m === 1 && <span className="wb hdr">{t('header', 'হেডার')}<i>8</i></span>}
        {chars.map((c, k) => (
          <span key={k} className="wchar">
            {m === 0 && <span className="wb st">0<i>start</i></span>}
            <span className="wb dat">{bits8(c)}<i>{c}</i></span>
            {m === 0 && <span className="wb sp">1<i>stop</i></span>}
            {m === 0 && k < chars.length - 1 && <span className="wgap">{t('idle', 'বিরতি')}</span>}
          </span>
        ))}
        {m === 1 && <span className="wb hdr">{t('trailer', 'ট্রেইলার')}<i>8</i></span>}
      </div>
      {chars.length > 0 && <p className="math">{t('Data bits', 'ডেটা বিট')}: {t(String(data), bd(data))} / {t('total', 'মোট')}: {t(String(total), bd(total))} <span className="arrow">→</span> <span className="hl">{t('efficiency', 'দক্ষতা')} {t(String(Math.round(data / total * 100)), bd(Math.round(data / total * 100)))}%</span></p>}
      <p className="note">{[
        t('Each character is sent on its own with a start bit (0) and a stop bit (1). Gaps between characters can be any length. Simple and cheap, but slow: 2 extra bits per 8. Example: keyboard to computer.', 'প্রতিটি ক্যারেক্টার আলাদাভাবে, একটি স্টার্ট বিট (০) ও একটি স্টপ বিটসহ (১) পাঠানো হয়। ক্যারেক্টারের মাঝে যেকোনো দৈর্ঘ্যের বিরতি থাকতে পারে। সহজ ও সস্তা, কিন্তু ধীর: প্রতি ৮ বিটে ২টি বাড়তি বিট। উদাহরণ: কি-বোর্ড থেকে কম্পিউটার।'),
        t('Characters are grouped into a block and sent together, with a header and trailer, and sender and receiver share a clock. No gaps, so it is fast and efficient. Needs a buffer to store the block. Example: computer to computer.', 'ক্যারেক্টারগুলো একটি ব্লকে জমা করে হেডার ও ট্রেইলারসহ একসাথে পাঠানো হয়; প্রেরক ও প্রাপক একই ক্লক মেনে চলে। বিরতি নেই, তাই দ্রুত ও দক্ষ। ব্লক রাখতে বাফার লাগে। উদাহরণ: কম্পিউটার থেকে কম্পিউটার।'),
        t('Like synchronous, but data must arrive at a steady, guaranteed rate with no delay, because it is played in real time. Example: live video and voice calls.', 'সিনক্রোনাসের মতো, তবে ডেটা নির্দিষ্ট গতিতে, দেরি ছাড়াই পৌঁছাতে হয়, কারণ তা সরাসরি চালানো হয়। উদাহরণ: লাইভ ভিডিও ও ভয়েস কল।')
      ][m]}</p>
    </div>
  )
}

export default function Basics() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Data communication</b> is the exchange of data between two devices through a medium, following a set of rules (protocol). Every WhatsApp message, video call and web page is data communication.</p>}
         bn={<p className="lede">কোনো মাধ্যমের ভেতর দিয়ে, নির্দিষ্ট নিয়ম (প্রোটোকল) মেনে দুটি যন্ত্রের মধ্যে ডেটা আদান-প্রদানকে <b>ডেটা কমিউনিকেশন</b> বলে। প্রতিটি হোয়াটসঅ্যাপ মেসেজ, ভিডিও কল ও ওয়েবপেজই ডেটা কমিউনিকেশন।</p>} />
      <Flow />
      <h2>{t('Bandwidth', 'ব্যান্ডউইথ')}</h2>
      <Bandwidth />
      <h2>{t('Data transmission methods', 'ডেটা ট্রান্সমিশন পদ্ধতি')}</h2>
      <Methods />
      <h2>{t('Which method?', 'কোন পদ্ধতি?')}</h2>
      <SortGame bins={[['Async', 'অ্যাসিনক্রোনাস'], ['Sync', 'সিনক্রোনাস'], ['Isochronous', 'আইসোক্রোনাস']]} items={[
        { t: ['Typing on a keyboard', 'কি-বোর্ডে টাইপ করা'], bin: 0, why: ['One character at a time, with pauses.', 'একবারে একটি ক্যারেক্টার, মাঝে বিরতি।'] },
        { t: ['Copying a file between two computers', 'দুই কম্পিউটারের মধ্যে ফাইল কপি'], bin: 1, why: ['Large blocks, no gaps.', 'বড় ব্লক, বিরতি নেই।'] },
        { t: ['A live cricket stream', 'লাইভ ক্রিকেট স্ট্রিম'], bin: 2, why: ['Must arrive on time, real-time.', 'সময়মতো পৌঁছাতে হবে, রিয়েল-টাইম।'] },
        { t: ['A video call', 'ভিডিও কল'], bin: 2, why: ['Real-time voice and picture.', 'রিয়েল-টাইম শব্দ ও ছবি।'] },
        { t: ['Start bit and stop bit on every character', 'প্রতিটি ক্যারেক্টারে স্টার্ট ও স্টপ বিট'], bin: 0, why: ['That is the async frame.', 'এটিই অ্যাসিনক্রোনাস ফ্রেম।'] },
        { t: ['Needs a buffer and a shared clock', 'বাফার ও একই ক্লক দরকার'], bin: 1, why: ['Blocks are stored then sent.', 'ব্লক জমা করে পাঠানো হয়।'] }
      ]} />
    </>
  )
}
