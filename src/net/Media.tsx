import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { useTick } from '../ict/tick'
import { Flips } from '../ict/kit'

type Cab = { en: string; bn: string; speedEn: string; speedBn: string; dEn: string; dBn: string; useEn: string; useBn: string; layers: { r: number; c: string; en: string; bn: string }[]; twist?: boolean }
const CABLES: Cab[] = [
  { en: 'Twisted pair', bn: 'টুইস্টেড পেয়ার', speedEn: 'Up to 10 Gbps, about 100 m', speedBn: '১০ Gbps পর্যন্ত, প্রায় ১০০ মিটার', twist: true,
    dEn: 'Pairs of insulated copper wires twisted together. Twisting cancels electrical noise. UTP (unshielded) is cheap; STP has a metal shield.', dBn: 'অন্তরিত তামার তারের জোড়া পেঁচিয়ে তৈরি। পেঁচানোর ফলে বৈদ্যুতিক নয়েজ কমে। UTP (শিল্ডবিহীন) সস্তা; STP তে ধাতব শিল্ড থাকে।',
    useEn: 'Telephone lines, LAN (Ethernet) cables with RJ-45 plugs.', useBn: 'টেলিফোন লাইন, RJ-45 প্লাগযুক্ত LAN (ইথারনেট) ক্যাবল।',
    layers: [{ r: 56, c: '#9cc7e6', en: 'Outer jacket', bn: 'বাইরের আবরণ' }] },
  { en: 'Coaxial', bn: 'কো-এক্সিয়াল', speedEn: 'Up to about 1 Gbps, a few km', speedBn: 'প্রায় ১ Gbps পর্যন্ত, কয়েক কিমি',
    dEn: 'A copper core, then insulation, then a braided metal shield, then a plastic jacket. The shield blocks interference.', dBn: 'মাঝে তামার কোর, তারপর অন্তরক, তারপর ধাতব জালের শিল্ড, শেষে প্লাস্টিকের আবরণ। শিল্ড বাইরের ব্যাঘাত আটকায়।',
    useEn: 'Cable TV (dish line), older networks, CCTV.', useBn: 'ক্যাবল টিভি (ডিশ লাইন), পুরোনো নেটওয়ার্ক, সিসিটিভি।',
    layers: [{ r: 56, c: '#4a4f55', en: 'Plastic jacket', bn: 'প্লাস্টিকের আবরণ' }, { r: 46, c: '#b9bec4', en: 'Braided shield', bn: 'ধাতব জাল (শিল্ড)' }, { r: 38, c: '#f3f1e8', en: 'Insulator', bn: 'অন্তরক' }, { r: 10, c: '#d38b3c', en: 'Copper core', bn: 'তামার কোর' }] },
  { en: 'Optical fibre', bn: 'অপটিক্যাল ফাইবার', speedEn: 'Tbps possible, 100+ km', speedBn: 'Tbps পর্যন্ত সম্ভব, ১০০+ কিমি',
    dEn: 'A thin glass or plastic core carries pulses of light. The cladding around it reflects the light back in (total internal reflection). No electrical noise, very fast, but costly and fragile.', dBn: 'সরু কাচ বা প্লাস্টিকের কোর দিয়ে আলোর পালস যায়। চারপাশের ক্ল্যাডিং আলোকে আবার ভেতরে প্রতিফলিত করে (পূর্ণ অভ্যন্তরীণ প্রতিফলন)। বৈদ্যুতিক নয়েজ নেই, অত্যন্ত দ্রুত, তবে দামি ও ভঙ্গুর।',
    useEn: 'Internet backbone, submarine cables (Bangladesh is on SEA-ME-WE 4 and 5), FTTH home internet.', useBn: 'ইন্টারনেট ব্যাকবোন, সাবমেরিন ক্যাবল (বাংলাদেশ SEA-ME-WE 4 ও 5 এ যুক্ত), FTTH বাসার ইন্টারনেট।',
    layers: [{ r: 56, c: '#f2b84b', en: 'Jacket', bn: 'আবরণ' }, { r: 42, c: '#e9eef2', en: 'Buffer coating', bn: 'বাফার কোটিং' }, { r: 30, c: '#bde3f5', en: 'Cladding', bn: 'ক্ল্যাডিং' }, { r: 14, c: '#ffffff', en: 'Glass core', bn: 'কাচের কোর' }] }
]

function Cables() {
  const t = useT()
  const [i, setI] = useState(2)
  const c = CABLES[i]
  return (
    <div className="tool">
      <div className="tool-h">{t('Look inside the cable', 'ক্যাবলের ভেতরে দেখো')}</div>
      <div className="pills">{CABLES.map((x, k) => <button key={k} aria-pressed={k === i} onClick={() => setI(k)}>{t(x.en, x.bn)}</button>)}</div>
      <div className="cab">
        <svg viewBox="-70 -70 140 140" className="cab-svg">
          {c.layers.map((l, k) => <circle key={k} r={l.r} fill={l.c} stroke="#00000018" />)}
          {c.twist && [[-22, -22, '#e07b39', '#fff'], [22, -22, '#3b8ed0', '#fff'], [-22, 22, '#3fa060', '#fff'], [22, 22, '#8a5a3c', '#fff']].map(([x, y, a, b], k) => (
            <g key={k} transform={`translate(${x} ${y})`}><circle cx="-7" r="8" fill={a as string} /><circle cx="7" r="8" fill={b as string} stroke={a as string} strokeWidth="2.5" /></g>
          ))}
          {i === 2 && <circle r="5" fill="#ffe27a" className="cab-glow" />}
        </svg>
        <div>
          <ul className="cab-l">{(c.twist ? [{ c: '#e07b39', en: '4 twisted pairs of copper wire', bn: 'তামার তারের ৪টি পেঁচানো জোড়া' }, ...c.layers] : c.layers).map((l, k) => <li key={k}><i style={{ background: l.c }} />{t(l.en, l.bn)}</li>)}</ul>
          <p className="math">⚡ {t(c.speedEn, c.speedBn)}</p>
        </div>
      </div>
      <p>{t(c.dEn, c.dBn)}</p>
      <p className="note">{t('Used for: ', 'ব্যবহার: ')}{t(c.useEn, c.useBn)}</p>
    </div>
  )
}

function Fibre() {
  const t = useT()
  const tick = useTick(40)
  const [ang, setAng] = useState(22)
  const crit = 48
  const ok = 90 - ang > crit
  const W = 640, H = 120, top = 30, bot = 90
  const pts: [number, number][] = [[0, 60]]
  if (ok) {
    const dx = (bot - top) / Math.tan(ang * Math.PI / 180)
    let x = 0, y = 60, dir = -1
    x += (y - top) / Math.tan(ang * Math.PI / 180); y = top; pts.push([x, y])
    while (x < W) { x += dx; y = dir < 0 ? bot : top; dir = -dir; pts.push([x, y]) }
  } else {
    const x = 30 / Math.tan(ang * Math.PI / 180); pts.push([x, top], [x + 70, -10])
  }
  const d = pts.map((p, k) => `${k ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1]}`).join(' ')
  return (
    <div className="tool">
      <div className="tool-h">{t('How light travels in a fibre', 'ফাইবারে আলো কীভাবে চলে')}</div>
      <svg viewBox={`0 -20 ${W} ${H + 30}`} className="fib-svg">
        <rect x="0" y="10" width={W} height="100" rx="12" className="fib-clad" />
        <rect x="0" y={top} width={W} height={bot - top} className="fib-core" />
        <path d={d} className="fib-ray" style={{ strokeDashoffset: -tick * 6 }} />
        {!ok && <text x="200" y="0" className="fib-leak">{t('light escapes!', 'আলো বেরিয়ে গেল!')}</text>}
      </svg>
      <label className="fld" style={{ flexWrap: 'wrap' }}><span>{t('Angle of the light ray', 'আলোক রশ্মির কোণ')}: {ang}°</span>
        <input type="range" min={8} max={70} value={ang} onChange={e => setAng(+e.target.value)} style={{ width: 260, accentColor: 'var(--g)' }} /></label>
      <p className={'verdict ' + (ok ? 'yes' : 'no')}>{ok
        ? t('Total internal reflection: the light keeps bouncing inside the core all the way to the other end.', 'পূর্ণ অভ্যন্তরীণ প্রতিফলন: আলো কোরের ভেতরে বারবার প্রতিফলিত হয়ে অপর প্রান্তে পৌঁছায়।')
        : t('The ray hits the edge too steeply (below the critical angle), so it passes into the cladding and is lost.', 'রশ্মি খুব খাড়াভাবে কিনারায় পড়ছে (সংকট কোণের চেয়ে কম), তাই ক্ল্যাডিংয়ে ঢুকে হারিয়ে যায়।')}</p>
    </div>
  )
}

export default function Media() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">The <b>medium</b> is the path data travels along. <b>Guided (wired)</b> media carry signals inside a cable: twisted pair, coaxial and optical fibre. <b>Unguided (wireless)</b> media send signals through the air as electromagnetic waves: radio waves, microwaves and infrared.</p>}
         bn={<p className="lede">ডেটা যে পথ দিয়ে চলে তাকে <b>মাধ্যম</b> বলে। <b>গাইডেড (তার মাধ্যম)</b> এ সংকেত ক্যাবলের ভেতর দিয়ে যায়: টুইস্টেড পেয়ার, কো-এক্সিয়াল ও অপটিক্যাল ফাইবার। <b>আনগাইডেড (তারবিহীন)</b> মাধ্যমে সংকেত বাতাসের মধ্য দিয়ে তড়িৎচুম্বকীয় তরঙ্গ হিসেবে যায়: রেডিও ওয়েভ, মাইক্রোওয়েভ ও ইনফ্রারেড।</p>} />
      <Cables />
      <Fibre />
      <div className="tscroll"><table className="t">
        <thead><tr><th></th><th>{t('Twisted pair', 'টুইস্টেড পেয়ার')}</th><th>{t('Coaxial', 'কো-এক্সিয়াল')}</th><th>{t('Optical fibre', 'অপটিক্যাল ফাইবার')}</th></tr></thead>
        <tbody>
          <tr><th>{t('Signal', 'সংকেত')}</th><td>{t('Electric', 'বৈদ্যুতিক')}</td><td>{t('Electric', 'বৈদ্যুতিক')}</td><td>{t('Light', 'আলো')}</td></tr>
          <tr><th>{t('Speed', 'গতি')}</th><td>{t('Medium', 'মাঝারি')}</td><td>{t('Medium–high', 'মাঝারি–বেশি')}</td><td>{t('Highest', 'সবচেয়ে বেশি')}</td></tr>
          <tr><th>{t('Noise', 'নয়েজ')}</th><td>{t('Affected', 'প্রভাবিত হয়')}</td><td>{t('Less', 'কম')}</td><td>{t('None', 'নেই')}</td></tr>
          <tr><th>{t('Cost', 'খরচ')}</th><td>{t('Cheapest', 'সবচেয়ে কম')}</td><td>{t('Medium', 'মাঝারি')}</td><td>{t('Highest', 'সবচেয়ে বেশি')}</td></tr>
        </tbody>
      </table></div>
      <h2>{t('Wireless (unguided) media', 'তারবিহীন (আনগাইডেড) মাধ্যম')}</h2>
      <Flips items={[
        { icon: '📻', t: ['Radio wave', 'রেডিও ওয়েভ'], d: ['3 kHz – 1 GHz. Spreads in all directions and passes through walls. AM/FM radio, TV, walkie-talkies.', '৩ kHz – ১ GHz। সব দিকে ছড়ায়, দেয়াল ভেদ করে। এএম/এফএম রেডিও, টিভি, ওয়াকি-টকি।'] },
        { icon: '🗼', t: ['Terrestrial microwave', 'টেরেস্ট্রিয়াল মাইক্রোওয়েভ'], d: ['1–300 GHz. Travels in a straight line, so dish antennas on towers must "see" each other, about 50 km apart because Earth curves. Mobile tower links.', '১–৩০০ GHz। সরলরেখায় চলে, তাই টাওয়ারের ডিশ অ্যান্টেনা পরস্পরকে "দেখতে" হয়; পৃথিবী বাঁকা বলে প্রায় ৫০ কিমি পরপর। মোবাইল টাওয়ারের সংযোগ।'] },
        { icon: '🛰️', t: ['Satellite microwave', 'স্যাটেলাইট মাইক্রোওয়েভ'], d: ['A ground station sends up (uplink) to a satellite, which sends down (downlink) to a far place. Covers whole countries. Bangabandhu Satellite-1 for TV and remote internet.', 'ভূ-কেন্দ্র থেকে স্যাটেলাইটে পাঠানো হয় (আপলিংক), স্যাটেলাইট দূরের জায়গায় ফেরত পাঠায় (ডাউনলিংক)। পুরো দেশ জুড়ে কাভারেজ। টিভি ও দুর্গম এলাকায় ইন্টারনেটের জন্য বঙ্গবন্ধু স্যাটেলাইট-১।'] },
        { icon: '🔦', t: ['Infrared', 'ইনফ্রারেড'], d: ['300 GHz – 400 THz. Very short range, line of sight, cannot pass walls. TV remotes, some sensors.', '৩০০ GHz – ৪০০ THz। খুব কম দূরত্ব, সরাসরি দেখা লাগে, দেয়াল ভেদ করে না। টিভি রিমোট, কিছু সেন্সর।'] }
      ]} />
    </>
  )
}
