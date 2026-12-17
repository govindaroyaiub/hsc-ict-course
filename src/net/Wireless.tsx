import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd } from '../ict/kit'

const TECH = [
  { en: 'Bluetooth', bn: 'ব্লুটুথ', m: 10, std: 'IEEE 802.15.1', spEn: 'about 1–3 Mbps (newer up to 50 Mbps)', spBn: 'প্রায় ১–৩ Mbps (নতুন সংস্করণে ৫০ Mbps পর্যন্ত)', net: 'PAN', c: '#3b7bbf',
    dEn: 'Short-range link between nearby devices: earbuds, smartwatch, file sharing. Made by Ericsson in 1994; named after the Danish king Harald Bluetooth.', dBn: 'কাছাকাছি যন্ত্রের মধ্যে স্বল্প দূরত্বের সংযোগ: ইয়ারবাড, স্মার্টওয়াচ, ফাইল শেয়ার। ১৯৯৪ সালে এরিকসন তৈরি করে; ডেনমার্কের রাজা হ্যারাল্ড ব্লুটুথের নামে নাম।' },
  { en: 'Wi-Fi', bn: 'ওয়াই-ফাই', m: 100, std: 'IEEE 802.11', spEn: 'tens of Mbps to several Gbps', spBn: 'কয়েক দশ Mbps থেকে কয়েক Gbps', net: 'LAN', c: '#2b7d60',
    dEn: 'Wireless LAN in homes, colleges, cafés. A router or access point creates a "hotspot" of about 30–100 m.', dBn: 'বাসা, কলেজ, ক্যাফেতে তারবিহীন LAN। রাউটার বা অ্যাক্সেস পয়েন্ট প্রায় ৩০–১০০ মিটারের একটি "হটস্পট" তৈরি করে।' },
  { en: 'WiMAX', bn: 'ওয়াইম্যাক্স', m: 50000, std: 'IEEE 802.16', spEn: 'up to about 70 Mbps (theory)', spBn: 'প্রায় ৭০ Mbps পর্যন্ত (তাত্ত্বিক)', net: 'MAN', c: '#b07d00',
    dEn: 'Worldwide Interoperability for Microwave Access: one tower covers a whole city, up to about 50 km. Used for broadband where cables cannot reach.', dBn: 'Worldwide Interoperability for Microwave Access: একটি টাওয়ার পুরো শহর, প্রায় ৫০ কিমি পর্যন্ত কাভার করে। যেখানে তার পৌঁছায় না সেখানে ব্রডব্যান্ডের জন্য।' }
]
const THINGS = [{ d: 3, i: '🎧', en: 'earbuds 3 m', bn: 'ইয়ারবাড ৩ মি' }, { d: 8, i: '⌚', en: 'watch 8 m', bn: 'ঘড়ি ৮ মি' }, { d: 40, i: '💻', en: 'laptop, next room 40 m', bn: 'পাশের ঘরে ল্যাপটপ ৪০ মি' }, { d: 90, i: '📱', en: 'phone in the yard 90 m', bn: 'উঠানে ফোন ৯০ মি' }, { d: 600, i: '🏪', en: 'shop 600 m', bn: 'দোকান ৬০০ মি' }, { d: 8000, i: '🏫', en: 'college 8 km', bn: 'কলেজ ৮ কিমি' }, { d: 35000, i: '🏙️', en: 'town 35 km', bn: 'শহর ৩৫ কিমি' }]
const rr = (m: number) => 22 + Math.log10(m) * 38

function Range() {
  const t = useT()
  const [i, setI] = useState(1)
  const T0 = TECH[i]
  return (
    <div className="tool">
      <div className="tool-h">{t('How far does the signal reach?', 'সংকেত কত দূর যায়?')}</div>
      <div className="pills">{TECH.map((x, k) => <button key={k} aria-pressed={k === i} onClick={() => setI(k)}>{t(x.en, x.bn)}</button>)}</div>
      <div className="rng">
        <svg viewBox="-230 -230 460 460" className="rng-svg">
          {[1, 10, 100, 1000, 10000, 100000].map(m => <circle key={m} r={rr(m)} className="rng-g" />)}
          <circle r={rr(T0.m)} fill={T0.c} opacity=".14" className="rng-c" />
          <circle r={rr(T0.m)} fill="none" stroke={T0.c} strokeWidth="2.5" strokeDasharray="6 5" className="rng-c" />
          <text y="8" textAnchor="middle" fontSize="26">🧑‍💻</text>
          {THINGS.map((x, k) => {
            const a = -2.2 + k * 0.95, r = rr(x.d), on = x.d <= T0.m
            return <g key={k} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r})`} className={'rng-t' + (on ? ' on' : '')}><circle r="15" /><text y="6" textAnchor="middle" fontSize="16">{x.i}</text></g>
          })}
        </svg>
        <div>
          <h3 style={{ color: T0.c, margin: '0 0 6px' }}>{t(T0.en, T0.bn)} <small className="tag-pill">{T0.net}</small></h3>
          <p className="math">{T0.std}</p>
          <p className="math">📏 {T0.m >= 1000 ? t(`about ${T0.m / 1000} km`, `প্রায় ${bd(T0.m / 1000)} কিমি`) : t(`about ${T0.m} m`, `প্রায় ${bd(T0.m)} মি`)} · ⚡ {t(T0.spEn, T0.spBn)}</p>
          <p>{t(T0.dEn, T0.dBn)}</p>
          <ul className="rng-list">{THINGS.map((x, k) => <li key={k} className={x.d <= T0.m ? 'on' : ''}>{x.d <= T0.m ? '✓' : '✗'} {t(x.en, x.bn)}</li>)}</ul>
        </div>
      </div>
      <p className="note">{t('Rings are on a log scale: each ring is 10 times farther than the one inside it.', 'বৃত্তগুলো লগ স্কেলে: প্রতিটি বৃত্ত ভেতরেরটির চেয়ে ১০ গুণ দূরে।')}</p>
    </div>
  )
}

const GENS = [
  { g: '1G', y: '1980s', yBn: '১৯৮০ এর দশক', bps: 0, sEn: 'Analog voice only', sBn: 'শুধু অ্যানালগ ভয়েস', fEn: 'Voice calls; poor quality, no security, no data.', fBn: 'ভয়েস কল; নিম্নমানের, নিরাপত্তা নেই, ডেটা নেই।' },
  { g: '2G', y: '1991 (BD: 1993)', yBn: '১৯৯১ (বাংলাদেশ: ১৯৯৩)', bps: 64e3, sEn: 'up to 64 kbps', sBn: '৬৪ kbps পর্যন্ত', fEn: 'Digital (GSM, CDMA). SMS, MMS, basic internet (GPRS/EDGE).', fBn: 'ডিজিটাল (GSM, CDMA)। SMS, MMS, সাধারণ ইন্টারনেট (GPRS/EDGE)।' },
  { g: '3G', y: '2001 (BD: 2012)', yBn: '২০০১ (বাংলাদেশ: ২০১২)', bps: 2e6, sEn: 'about 2 Mbps', sBn: 'প্রায় ২ Mbps', fEn: 'Video calls, mobile internet, apps. Teletalk launched 3G in Bangladesh.', fBn: 'ভিডিও কল, মোবাইল ইন্টারনেট, অ্যাপ। টেলিটক বাংলাদেশে 3G চালু করে।' },
  { g: '4G', y: '2009 (BD: 2018)', yBn: '২০০৯ (বাংলাদেশ: ২০১৮)', bps: 50e6, sEn: '50–100 Mbps', sBn: '৫০–১০০ Mbps', fEn: 'LTE. HD streaming, online gaming, fully IP based.', fBn: 'LTE। HD স্ট্রিমিং, অনলাইন গেমিং, সম্পূর্ণ IP ভিত্তিক।' },
  { g: '5G', y: '2019 (BD trial: 2021)', yBn: '২০১৯ (বাংলাদেশে পরীক্ষামূলক: ২০২১)', bps: 1e9, sEn: '1–10 Gbps', sBn: '১–১০ Gbps', fEn: 'Very low delay. Self-driving cars, remote surgery, Internet of Things.', fBn: 'অত্যন্ত কম বিলম্ব। চালকবিহীন গাড়ি, দূর থেকে অস্ত্রোপচার, ইন্টারনেট অব থিংস।' }
]

function Gens() {
  const t = useT()
  const [go, setGo] = useState(false)
  const bits = 8e9
  const time = (bps: number) => {
    if (!bps) return t('cannot send data', 'ডেটা পাঠানো যায় না')
    const s = bits / bps
    if (s >= 3600) return t(`${(s / 3600).toFixed(1)} hours`, `${bd((s / 3600).toFixed(1))} ঘণ্টা`)
    if (s >= 60) return t(`${(s / 60).toFixed(1)} minutes`, `${bd((s / 60).toFixed(1))} মিনিট`)
    return t(`${s.toFixed(0)} seconds`, `${bd(s.toFixed(0))} সেকেন্ড`)
  }
  return (
    <div className="tool">
      <div className="tool-h">{t('Download a 1 GB movie on each generation', 'প্রতিটি জেনারেশনে ১ GB সিনেমা ডাউনলোড')}</div>
      <div className="gens">
        {GENS.map((g, k) => {
          const s = g.bps ? bits / g.bps : 0
          const dur = g.bps ? Math.min(6, Math.max(0.3, Math.log10(s) * 1.2)) : 0
          return (
            <div key={k} className="gen">
              <b className="gen-g">{g.g}</b>
              <div className="gen-m"><small>{t(g.y, g.yBn)} · {t(g.sEn, g.sBn)}</small><span>{t(g.fEn, g.fBn)}</span>
                <div className="race-track"><i style={{ width: go && g.bps ? '100%' : '0%', transitionDuration: go ? `${dur}s` : '0s', background: !g.bps ? '#ddd' : undefined }} /></div></div>
              <span className="gen-t">{go ? time(g.bps) : ''}</span>
            </div>
          )
        })}
      </div>
      <button className="btn" onClick={() => setGo(!go)}>{go ? t('Reset', 'রিসেট') : t('Start download', 'ডাউনলোড শুরু')}</button>
      <p className="note">{t('Times use typical speeds and are approximate. Bars race on a log scale so 2G finishes on screen.', 'সময়গুলো সাধারণ গতি ধরে, আনুমানিক। লগ স্কেলে দেখানো হয়েছে, তাই 2G ও পর্দায় শেষ হয়।')}</p>
    </div>
  )
}

export default function Wireless() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Wireless communication</b> sends data through the air using radio waves, so devices can connect without cables. The three main wireless systems in your syllabus are <b>Bluetooth</b>, <b>Wi-Fi</b> and <b>WiMAX</b>, plus <b>mobile communication</b>.</p>}
         bn={<p className="lede">তার ছাড়া, রেডিও তরঙ্গ ব্যবহার করে বাতাসের মধ্য দিয়ে ডেটা আদান-প্রদানকে <b>তারবিহীন যোগাযোগ</b> বলে। সিলেবাসের তিনটি প্রধান তারবিহীন ব্যবস্থা হলো <b>ব্লুটুথ</b>, <b>ওয়াই-ফাই</b> ও <b>ওয়াইম্যাক্স</b>, সাথে <b>মোবাইল যোগাযোগ</b>।</p>} />
      <Range />
      <T en={<><h2>Mobile communication</h2><p>A mobile network divides an area into small <b>cells</b>, each with a tower (base station). As you move, your call is handed from one cell's tower to the next (handover). That is why it is also called <b>cellular</b> communication.</p></>}
         bn={<><h2>মোবাইল যোগাযোগ</h2><p>মোবাইল নেটওয়ার্ক একটি এলাকাকে ছোট ছোট <b>সেল</b> এ ভাগ করে, প্রতিটিতে একটি টাওয়ার (বেস স্টেশন) থাকে। তুমি চলতে থাকলে কলটি এক সেলের টাওয়ার থেকে পরেরটিতে হস্তান্তর হয় (হ্যান্ডওভার)। এজন্য একে <b>সেলুলার</b> যোগাযোগও বলে।</p></>} />
      <Gens />
    </>
  )
}
