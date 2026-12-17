import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { useTick } from '../ict/tick'
import { SortGame } from '../ict/kit'

type Pkt = { id: number; dir: 1 | -1; t0: number }
const DUR = 1600

function Duplex() {
  const t = useT()
  useTick(40)
  const [mode, setMode] = useState<0 | 1 | 2>(1)
  const [pk, setPk] = useState<Pkt[]>([])
  const [msg, setMsg] = useState('')
  const now = Date.now()
  const live = pk.filter(p => now - p.t0 < DUR)
  function send(dir: 1 | -1) {
    if (mode === 0 && dir === -1) { setMsg(t('Simplex: B can only receive. Data flows one way only.', 'সিমপ্লেক্স: B শুধু গ্রহণ করতে পারে। ডেটা কেবল এক দিকে যায়।')); return }
    if (mode === 1 && live.some(p => p.dir !== dir)) { setMsg(t('Half-duplex: the line is busy in the other direction. Wait your turn!', 'হাফ-ডুপ্লেক্স: অন্য দিক থেকে ডেটা আসছে, লাইন ব্যস্ত। অপেক্ষা করো!')); return }
    setMsg(''); setPk([...live, { id: now + Math.random(), dir, t0: now }])
  }
  const names: [string, string][] = [['Simplex', 'সিমপ্লেক্স'], ['Half-duplex', 'হাফ-ডুপ্লেক্স'], ['Full-duplex', 'ফুল-ডুপ্লেক্স']]
  const ex: [string, string][] = [['Radio, TV broadcast, keyboard → computer', 'রেডিও, টিভি সম্প্রচার, কি-বোর্ড → কম্পিউটার'], ['Walkie-talkie: press to talk, release to listen', 'ওয়াকি-টকি: চেপে কথা বলো, ছেড়ে শোনো'], ['Mobile phone call: both talk and hear at once', 'মোবাইল ফোন কল: দুজনই একসাথে বলে ও শোনে']]
  const ic = [['📻', '🔈'], ['📟', '📟'], ['📱', '📱']][mode]
  return (
    <div className="tool">
      <div className="tool-h">{t('Transmission mode simulator', 'ট্রান্সমিশন মোড সিমুলেটর')}</div>
      <div className="pills">{names.map((n, k) => <button key={k} aria-pressed={mode === k} onClick={() => { setMode(k as 0 | 1 | 2); setPk([]); setMsg('') }}>{t(n[0], n[1])}</button>)}</div>
      <div className="dpx">
        <div className="dpx-dev"><span>{ic[0]}</span><b>A</b><button className="btn small" onClick={() => send(1)}>{t('Send →', 'পাঠাও →')}</button></div>
        <div className="dpx-line">
          <svg viewBox="0 0 400 80" preserveAspectRatio="none">
            <path d={mode === 2 ? 'M0 28 H400 M0 52 H400' : 'M0 40 H400'} className="dpx-w" />
            {mode === 0 && <path d="M180 30 L200 40 L180 50" className="dpx-ar" />}
          </svg>
          {live.map(p => {
            const f = (now - p.t0) / DUR
            const x = p.dir === 1 ? f : 1 - f
            const y = mode === 2 ? (p.dir === 1 ? 35 : 65) : 50
            return <i key={p.id} className={'dpx-p' + (p.dir === -1 ? ' back' : '')} style={{ left: `${x * 100}%`, top: `${y}%` }} />
          })}
        </div>
        <div className="dpx-dev"><span>{ic[1]}</span><b>B</b><button className="btn small" onClick={() => send(-1)} disabled={mode === 0}>{t('← Send', '← পাঠাও')}</button></div>
      </div>
      {msg ? <p className="verdict no">{msg}</p> : <p className="math"><span className="hl">{t(names[mode][0], names[mode][1])}</span> <span className="arrow">{t(ex[mode][0], ex[mode][1])}</span></p>}
    </div>
  )
}

const R = [[300, 30], [380, 75], [400, 150], [380, 225], [300, 270], [220, 250]] as const
const GROUP = [1, 2, 4]

function Cast() {
  const t = useT()
  useTick(40)
  const [mode, setMode] = useState(0)
  const [t0, setT0] = useState(0)
  const [to, setTo] = useState(3)
  const targets = mode === 0 ? [to] : mode === 1 ? [0, 1, 2, 3, 4, 5] : GROUP
  const f = Math.min(1, (Date.now() - t0) / 1200)
  const names: [string, string][] = [['Unicast', 'ইউনিকাস্ট'], ['Broadcast', 'ব্রডকাস্ট'], ['Multicast', 'মাল্টিকাস্ট']]
  const d: [string, string][] = [
    ['One sender → one chosen receiver. Click a computer to pick it. Example: a private message, a phone call.', 'একজন প্রেরক → একজন নির্দিষ্ট প্রাপক। কম্পিউটারে ক্লিক করে বাছাই করো। উদাহরণ: ব্যক্তিগত মেসেজ, ফোন কল।'],
    ['One sender → every receiver on the network. Example: radio, TV, a public announcement.', 'একজন প্রেরক → নেটওয়ার্কের সব প্রাপক। উদাহরণ: রেডিও, টিভি, সবার জন্য ঘোষণা।'],
    ['One sender → only the members of a group (yellow). Example: a WhatsApp group, a video conference.', 'একজন প্রেরক → শুধু একটি গ্রুপের সদস্যরা (হলুদ)। উদাহরণ: হোয়াটসঅ্যাপ গ্রুপ, ভিডিও কনফারেন্স।']
  ]
  return (
    <div className="tool">
      <div className="tool-h">{t('Who receives it?', 'কে পাবে?')}</div>
      <div className="row">
        <div className="pills">{names.map((n, k) => <button key={k} aria-pressed={mode === k} onClick={() => { setMode(k); setT0(Date.now()) }}>{t(n[0], n[1])}</button>)}</div>
        <button className="btn" onClick={() => setT0(Date.now())}>{t('Send', 'পাঠাও')} ✉</button>
      </div>
      <svg viewBox="0 0 460 300" className="cast-svg">
        {R.map(([x, y], k) => <line key={k} x1="90" y1="150" x2={x} y2={y} className={'cast-l' + (targets.includes(k) ? ' on' : '')} />)}
        <g transform="translate(90 150)"><circle r="34" className="cast-s" /><text y="9" textAnchor="middle" className="cast-ic">🖥️</text></g>
        {R.map(([x, y], k) => {
          const hit = targets.includes(k) && f >= 1 && t0 > 0
          return <g key={k} transform={`translate(${x} ${y})`} className="cast-r" onClick={() => { if (mode === 0) { setTo(k); setT0(Date.now()) } }}>
            <circle r="24" className={(mode === 2 && GROUP.includes(k) ? 'grp ' : '') + (hit ? 'hit' : '')} /><text y="7" textAnchor="middle" className="cast-ic sm">💻</text>
          </g>
        })}
        {t0 > 0 && f < 1 && targets.map(k => <circle key={k} r="7" cx={90 + (R[k][0] - 90) * f} cy={150 + (R[k][1] - 150) * f} className="cast-p" />)}
      </svg>
      <p className="note">{t(d[mode][0], d[mode][1])}</p>
    </div>
  )
}

export default function Modes() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">The <b>transmission mode</b> is the direction in which data can flow between two devices. There are three: <b>simplex</b> (one way only), <b>half-duplex</b> (both ways, but one at a time) and <b>full-duplex</b> (both ways at the same time).</p>}
         bn={<p className="lede">দুটি যন্ত্রের মধ্যে ডেটা কোন দিকে প্রবাহিত হতে পারে, তাকে <b>ট্রান্সমিশন মোড</b> বলে। তিন ধরনের: <b>সিমপ্লেক্স</b> (শুধু এক দিকে), <b>হাফ-ডুপ্লেক্স</b> (দুই দিকে, তবে একবারে এক দিকে) এবং <b>ফুল-ডুপ্লেক্স</b> (একই সময়ে দুই দিকে)।</p>} />
      <Duplex />
      <T en={<><h2>Unicast, broadcast, multicast</h2><p>Modes can also be grouped by <b>how many receivers</b> get the data.</p></>}
         bn={<><h2>ইউনিকাস্ট, ব্রডকাস্ট, মাল্টিকাস্ট</h2><p>কতজন প্রাপক ডেটা পায়, সেই অনুযায়ীও মোড ভাগ করা যায়।</p></>} />
      <Cast />
      <h2>{t('Sort them', 'বাছাই করো')}</h2>
      <SortGame bins={[['Simplex', 'সিমপ্লেক্স'], ['Half', 'হাফ'], ['Full', 'ফুল']]} items={[
        { t: ['FM radio', 'এফএম রেডিও'], bin: 0, why: ['Station sends, you only listen.', 'স্টেশন পাঠায়, তুমি শুধু শোনো।'] },
        { t: ['Walkie-talkie', 'ওয়াকি-টকি'], bin: 1, why: ['Take turns.', 'পালা করে।'] },
        { t: ['Mobile phone call', 'মোবাইল ফোন কল'], bin: 2, why: ['Talk and listen together.', 'একসাথে বলা ও শোনা।'] },
        { t: ['Computer → printer (old printers)', 'কম্পিউটার → প্রিন্টার (পুরোনো প্রিন্টার)'], bin: 0, why: ['One direction.', 'এক দিকে।'] },
        { t: ['Video call', 'ভিডিও কল'], bin: 2, why: ['Both directions at once.', 'একসাথে দুই দিকে।'] },
        { t: ['Police wireless radio', 'পুলিশের ওয়্যারলেস'], bin: 1, why: ['"Over": one speaks at a time.', '"ওভার": একজন একবারে বলে।'] }
      ]} />
    </>
  )
}
