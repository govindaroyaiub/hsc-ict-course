import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { useTick } from '../ict/tick'
import { Flips, SortGame } from '../ict/kit'

const AREAS = [
  { k: 'PAN', en: 'Personal Area Network', bn: 'পার্সোনাল এরিয়া নেটওয়ার্ক', rEn: 'about 10 m', rBn: 'প্রায় ১০ মিটার', i: '🧍', ex: ['Phone + earbuds + smartwatch over Bluetooth', 'ব্লুটুথে ফোন + ইয়ারবাড + স্মার্টওয়াচ'] },
  { k: 'LAN', en: 'Local Area Network', bn: 'লোকাল এরিয়া নেটওয়ার্ক', rEn: 'a building or campus, up to about 1 km', rBn: 'একটি ভবন বা ক্যাম্পাস, প্রায় ১ কিমি পর্যন্ত', i: '🏫', ex: ['Your college computer lab', 'তোমার কলেজের কম্পিউটার ল্যাব'] },
  { k: 'MAN', en: 'Metropolitan Area Network', bn: 'মেট্রোপলিটন এরিয়া নেটওয়ার্ক', rEn: 'a city, up to about 50 km', rBn: 'একটি শহর, প্রায় ৫০ কিমি পর্যন্ত', i: '🏙️', ex: ['Cable TV or ISP network across Dhaka', 'ঢাকা জুড়ে ক্যাবল টিভি বা ISP নেটওয়ার্ক'] },
  { k: 'WAN', en: 'Wide Area Network', bn: 'ওয়াইড এরিয়া নেটওয়ার্ক', rEn: 'countries and continents', rBn: 'দেশ ও মহাদেশ জুড়ে', i: '🌏', ex: ['The Internet, a bank\'s branches all over the country', 'ইন্টারনেট, সারাদেশে একটি ব্যাংকের শাখাগুলো'] }
]

function Areas() {
  const t = useT()
  const [i, setI] = useState(1)
  const a = AREAS[i]
  return (
    <div className="tool">
      <div className="tool-h">{t('Networks by size', 'আকার অনুযায়ী নেটওয়ার্ক')}</div>
      <div className="areas">
        {AREAS.map((x, k) => <button key={k} className={'area' + (k === i ? ' on' : '')} onClick={() => setI(k)} style={{ ['--s' as string]: 0.7 + k * 0.18 }}><span>{x.i}</span><b>{x.k}</b></button>)}
      </div>
      <h3 style={{ margin: '12px 0 4px' }}>{a.k}: {t(a.en, a.bn)}</h3>
      <p className="math">📏 {t(a.rEn, a.rBn)}</p>
      <p>{t('Example: ', 'উদাহরণ: ')}{t(a.ex[0], a.ex[1])}</p>
    </div>
  )
}

const PCS = ['A', 'B', 'C', 'D', 'E']
const POS = [[70, 50], [70, 170], [430, 50], [430, 170], [250, 230]] as const
const HUB = [250, 110] as const

function HubSwitch() {
  const t = useT()
  useTick(40)
  const [dev, setDev] = useState<'hub' | 'switch'>('hub')
  const [from, setFrom] = useState(0)
  const [to, setTo] = useState(3)
  const [mac, setMac] = useState<Record<string, number>>({})
  const [anim, setAnim] = useState<{ t0: number; out: number[]; from: number; to: number } | null>(null)
  const [log, setLog] = useState('')
  function send() {
    if (from === to) return
    let out: number[]
    const known = dev === 'switch' && mac[PCS[to]] !== undefined
    if (dev === 'hub' || !known) out = PCS.map((_, k) => k).filter(k => k !== from); else out = [to]
    if (dev === 'switch') setMac({ ...mac, [PCS[from]]: from + 1 })
    setAnim({ t0: Date.now(), out, from, to })
    setLog(dev === 'hub'
      ? t(`The hub copies the packet to every port. ${out.length - 1} computers receive data that is not for them and throw it away.`, `হাব প্যাকেটটি সব পোর্টে কপি করে পাঠায়। ${out.length - 1}টি কম্পিউটার অপ্রয়োজনীয় ডেটা পেয়ে ফেলে দেয়।`)
      : known ? t(`The switch looks up ${PCS[to]} in its MAC table and sends the packet only to port ${to + 1}.`, `সুইচ তার MAC টেবিলে ${PCS[to]} খুঁজে শুধু ${to + 1} নম্বর পোর্টে পাঠায়।`)
        : t(`The switch does not know where ${PCS[to]} is yet, so it floods once, and it learns that ${PCS[from]} is on port ${from + 1}. Send again from ${PCS[to]}'s side to teach it more.`, `সুইচ এখনো জানে না ${PCS[to]} কোথায়, তাই একবার সবাইকে পাঠায়, আর শিখে নেয় ${PCS[from]} আছে ${from + 1} নম্বর পোর্টে। আরও শেখাতে ${PCS[to]} থেকে পাঠাও।`))
  }
  const f = anim ? (Date.now() - anim.t0) / 1400 : 2
  const p1 = Math.min(1, f * 2), p2 = Math.max(0, Math.min(1, f * 2 - 1))
  return (
    <div className="tool">
      <div className="tool-h">{t('Hub or switch? Send a packet', 'হাব নাকি সুইচ? একটি প্যাকেট পাঠাও')}</div>
      <div className="row">
        <div className="pills"><button aria-pressed={dev === 'hub'} onClick={() => { setDev('hub'); setAnim(null); setLog('') }}>{t('Hub', 'হাব')}</button><button aria-pressed={dev === 'switch'} onClick={() => { setDev('switch'); setAnim(null); setLog(''); setMac({}) }}>{t('Switch', 'সুইচ')}</button></div>
        <label className="fld"><span>{t('From', 'থেকে')}</span><select value={from} onChange={e => setFrom(+e.target.value)}>{PCS.map((p, k) => <option key={k} value={k}>{p}</option>)}</select></label>
        <label className="fld"><span>{t('To', 'প্রতি')}</span><select value={to} onChange={e => setTo(+e.target.value)}>{PCS.map((p, k) => <option key={k} value={k}>{p}</option>)}</select></label>
        <button className="btn" onClick={send} disabled={from === to}>{t('Send', 'পাঠাও')} ✉</button>
      </div>
      <div className="hs">
        <svg viewBox="0 0 500 270" className="hs-svg">
          {POS.map(([x, y], k) => <line key={k} x1={HUB[0]} y1={HUB[1]} x2={x} y2={y} className={'hs-l' + (anim && f < 1 && (k === anim.from || anim.out.includes(k)) ? ' on' : '')} />)}
          <g transform={`translate(${HUB[0]} ${HUB[1]})`}><rect x="-50" y="-20" width="100" height="40" rx="8" className={'hs-dev ' + dev} /><text y="6" textAnchor="middle" className="hs-dt">{dev === 'hub' ? t('HUB', 'হাব') : t('SWITCH', 'সুইচ')}</text></g>
          {POS.map(([x, y], k) => {
            const got = anim && f >= 1 && anim.out.includes(k)
            return <g key={k} transform={`translate(${x} ${y})`}><rect x="-30" y="-22" width="60" height="44" rx="8" className={'hs-pc' + (k === from ? ' src' : '') + (got ? (k === anim!.to ? ' ok' : ' drop') : '')} /><text y="7" textAnchor="middle" className="hs-n">{PCS[k]}</text>{got && <text y="-30" textAnchor="middle" className="hs-tag">{k === anim!.to ? '✓' : '🗑'}</text>}</g>
          })}
          {anim && f < 1 && (p2 === 0
            ? <circle r="8" cx={POS[anim.from][0] + (HUB[0] - POS[anim.from][0]) * p1} cy={POS[anim.from][1] + (HUB[1] - POS[anim.from][1]) * p1} className="hs-p" />
            : anim.out.map(k => <circle key={k} r="8" cx={HUB[0] + (POS[k][0] - HUB[0]) * p2} cy={HUB[1] + (POS[k][1] - HUB[1]) * p2} className="hs-p" />))}
        </svg>
        {dev === 'switch' && <table className="t small hs-mac"><thead><tr><th>MAC</th><th>{t('Port', 'পোর্ট')}</th></tr></thead><tbody>{Object.keys(mac).length ? Object.entries(mac).sort().map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>) : <tr><td colSpan={2}>{t('empty', 'খালি')}</td></tr>}</tbody></table>}
      </div>
      {log && <p className="note">{log}</p>}
    </div>
  )
}

const OSI = [
  { n: 7, en: 'Application', bn: 'অ্যাপ্লিকেশন', dEn: 'Services the user sees: web (HTTP), email, file transfer.', dBn: 'ব্যবহারকারী যে সেবা দেখে: ওয়েব (HTTP), ইমেইল, ফাইল ট্রান্সফার।' },
  { n: 6, en: 'Presentation', bn: 'প্রেজেন্টেশন', dEn: 'Format, encrypt and compress data.', dBn: 'ডেটার ফরম্যাট, এনক্রিপশন ও কম্প্রেশন।' },
  { n: 5, en: 'Session', bn: 'সেশন', dEn: 'Start, manage and end a conversation between two devices.', dBn: 'দুটি যন্ত্রের মধ্যে সংযোগ শুরু, পরিচালনা ও শেষ করা।' },
  { n: 4, en: 'Transport', bn: 'ট্রান্সপোর্ট', dEn: 'Split data into segments, deliver reliably (TCP).', dBn: 'ডেটাকে সেগমেন্টে ভাগ করে নির্ভরযোগ্যভাবে পৌঁছানো (TCP)।' },
  { n: 3, en: 'Network', bn: 'নেটওয়ার্ক', dEn: 'Find the best route using IP addresses. Device: router.', dBn: 'IP অ্যাড্রেস ব্যবহার করে সেরা পথ খোঁজা। যন্ত্র: রাউটার।' },
  { n: 2, en: 'Data link', bn: 'ডেটা লিংক', dEn: 'Send frames to the next device using MAC addresses. Devices: switch, bridge.', dBn: 'MAC অ্যাড্রেস দিয়ে পরের যন্ত্রে ফ্রেম পাঠানো। যন্ত্র: সুইচ, ব্রিজ।' },
  { n: 1, en: 'Physical', bn: 'ফিজিক্যাল', dEn: 'Bits as electrical, light or radio signals. Devices: hub, repeater, cables.', dBn: 'বিটকে বৈদ্যুতিক, আলো বা রেডিও সংকেতে পাঠানো। যন্ত্র: হাব, রিপিটার, ক্যাবল।' }
]

function Osi() {
  const t = useT()
  const [i, setI] = useState(4)
  return (
    <div className="tool">
      <div className="tool-h">{t('OSI model: 7 layers', 'OSI মডেল: ৭টি স্তর')}</div>
      <div className="osi">
        <div className="osi-stack">{OSI.map((l, k) => <button key={k} className={k === i ? 'on' : ''} onClick={() => setI(k)} style={{ ['--k' as string]: k }}><span>{l.n}</span>{t(l.en, l.bn)}</button>)}</div>
        <div><h3 style={{ marginTop: 0 }}>{t(`Layer ${OSI[i].n}: ${OSI[i].en}`, `স্তর ${'০১২৩৪৫৬৭'[OSI[i].n]}: ${OSI[i].bn}`)}</h3><p>{t(OSI[i].dEn, OSI[i].dBn)}</p>
          <p className="note">{t('Sending: data goes down from 7 to 1, each layer adding its own header. Receiving: it goes up from 1 to 7, each layer removing its header. Memory trick (7→1): "All People Seem To Need Data Processing".', 'পাঠানোর সময় ডেটা ৭ থেকে ১ এ নামে, প্রতিটি স্তর নিজের হেডার যোগ করে। গ্রহণের সময় ১ থেকে ৭ এ ওঠে, প্রতিটি স্তর হেডার সরায়। মনে রাখার কৌশল (৭→১): "All People Seem To Need Data Processing"।')}</p></div>
      </div>
    </div>
  )
}

export default function Network() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">A <b>computer network</b> is two or more computers connected so they can share data, files, printers and internet. Networks are classed by <b>size</b> (PAN, LAN, MAN, WAN) and by <b>how they are organised</b> (peer-to-peer or client-server).</p>}
         bn={<p className="lede">ডেটা, ফাইল, প্রিন্টার ও ইন্টারনেট শেয়ার করার জন্য দুই বা ততোধিক কম্পিউটারের সংযোগকে <b>কম্পিউটার নেটওয়ার্ক</b> বলে। নেটওয়ার্ককে <b>আকার</b> (PAN, LAN, MAN, WAN) এবং <b>গঠন</b> (পিয়ার-টু-পিয়ার বা ক্লায়েন্ট-সার্ভার) অনুযায়ী ভাগ করা হয়।</p>} />
      <Areas />
      <h2>{t('Peer-to-peer vs client-server', 'পিয়ার-টু-পিয়ার বনাম ক্লায়েন্ট-সার্ভার')}</h2>
      <div className="meth3 two">
        <div className="box">
          <svg viewBox="0 0 200 120" className="arch-svg">{[[40, 30], [160, 30], [40, 95], [160, 95]].map(([x, y], k, a) => a.slice(k + 1).map(([x2, y2], j) => <line key={k + '-' + j} x1={x} y1={y} x2={x2} y2={y2} className="hs-l on" />))}{[[40, 30], [160, 30], [40, 95], [160, 95]].map(([x, y], k) => <text key={k} x={x} y={y + 8} textAnchor="middle" fontSize="24">💻</text>)}</svg>
          <h3>{t('Peer-to-peer (P2P)', 'পিয়ার-টু-পিয়ার (P2P)')}</h3>
          <p>{t('Every computer is equal and shares directly with the others. Cheap and simple, good for a few computers; weak security, no central backup.', 'প্রতিটি কম্পিউটার সমান এবং সরাসরি একে অপরের সাথে শেয়ার করে। সস্তা ও সহজ, অল্প কম্পিউটারের জন্য ভালো; নিরাপত্তা দুর্বল, কেন্দ্রীয় ব্যাকআপ নেই।')}</p>
        </div>
        <div className="box">
          <svg viewBox="0 0 200 120" className="arch-svg">{[[30, 100], [80, 105], [120, 105], [170, 100]].map(([x, y], k) => <line key={k} x1="100" y1="35" x2={x} y2={y - 10} className="hs-l on" />)}<text x="100" y="45" textAnchor="middle" fontSize="30">🗄️</text>{[[30, 100], [80, 105], [120, 105], [170, 100]].map(([x, y], k) => <text key={k} x={x} y={y + 8} textAnchor="middle" fontSize="22">💻</text>)}</svg>
          <h3>{t('Client-server', 'ক্লায়েন্ট-সার্ভার')}</h3>
          <p>{t('A powerful server stores data and gives services; clients request them. Secure, easy to back up and manage; costly, and if the server fails everyone is affected. Example: Facebook, a bank.', 'শক্তিশালী একটি সার্ভার ডেটা রাখে ও সেবা দেয়; ক্লায়েন্টরা অনুরোধ করে। নিরাপদ, ব্যাকআপ ও ব্যবস্থাপনা সহজ; ব্যয়বহুল, আর সার্ভার বিকল হলে সবাই সমস্যায় পড়ে। উদাহরণ: ফেসবুক, ব্যাংক।')}</p>
        </div>
      </div>
      <h2>{t('Network devices', 'নেটওয়ার্ক ডিভাইস')}</h2>
      <HubSwitch />
      <Flips items={[
        { icon: '🔌', t: ['NIC (network card)', 'NIC (নেটওয়ার্ক কার্ড)'], d: ['Connects a computer to the network. Each has a unique 48-bit MAC address.', 'কম্পিউটারকে নেটওয়ার্কে যুক্ত করে। প্রত্যেকটির একটি অনন্য ৪৮-বিটের MAC অ্যাড্রেস থাকে।'] },
        { icon: '📠', t: ['Modem', 'মডেম'], d: ['MOdulator-DEModulator: turns digital data into analog signals for phone lines and back again.', 'মডুলেটর-ডিমডুলেটর: ডিজিটাল ডেটাকে টেলিফোন লাইনের অ্যানালগ সংকেতে রূপান্তর করে, আবার ফিরিয়ে আনে।'] },
        { icon: '🔀', t: ['Hub', 'হাব'], d: ['Central box that copies every packet to all ports. Simple but wasteful.', 'কেন্দ্রীয় যন্ত্র যা প্রতিটি প্যাকেট সব পোর্টে কপি করে। সহজ কিন্তু অপচয়মূলক।'] },
        { icon: '🎛️', t: ['Switch', 'সুইচ'], d: ['Learns MAC addresses and sends each packet only to the right port. Faster and more secure than a hub.', 'MAC অ্যাড্রেস শিখে প্রতিটি প্যাকেট শুধু সঠিক পোর্টে পাঠায়। হাবের চেয়ে দ্রুত ও নিরাপদ।'] },
        { icon: '📶', t: ['Router', 'রাউটার'], d: ['Connects different networks (your LAN to the internet) and picks the best route using IP addresses.', 'ভিন্ন নেটওয়ার্ক যুক্ত করে (তোমার LAN কে ইন্টারনেটে) এবং IP অ্যাড্রেস দিয়ে সেরা পথ বেছে নেয়।'] },
        { icon: '📡', t: ['Repeater', 'রিপিটার'], d: ['Boosts a weak signal so it can travel farther.', 'দুর্বল সংকেতকে শক্তিশালী করে, যাতে আরও দূরে যেতে পারে।'] },
        { icon: '🌉', t: ['Bridge', 'ব্রিজ'], d: ['Joins two LAN segments of the same type and filters traffic between them.', 'একই ধরনের দুটি LAN অংশ যুক্ত করে এবং তাদের মধ্যে ট্রাফিক ফিল্টার করে।'] },
        { icon: '🚪', t: ['Gateway', 'গেটওয়ে'], d: ['Connects networks that use different protocols, translating between them.', 'ভিন্ন প্রোটোকলের নেটওয়ার্ক যুক্ত করে, একটির ভাষা অন্যটিতে অনুবাদ করে।'] }
      ]} />
      <h2>{t('Match the device', 'যন্ত্র মেলাও')}</h2>
      <SortGame bins={[['Router', 'রাউটার'], ['Switch', 'সুইচ'], ['Modem', 'মডেম']]} items={[
        { t: ['Connects the home LAN to the internet', 'বাসার LAN কে ইন্টারনেটে যুক্ত করে'], bin: 0, why: ['Links two different networks.', 'দুটি ভিন্ন নেটওয়ার্ক যুক্ত করে।'] },
        { t: ['Digital ↔ analog conversion', 'ডিজিটাল ↔ অ্যানালগ রূপান্তর'], bin: 2, why: ['Modulation and demodulation.', 'মডুলেশন ও ডিমডুলেশন।'] },
        { t: ['Uses a MAC address table', 'MAC অ্যাড্রেস টেবিল ব্যবহার করে'], bin: 1, why: ['Learns which port each device is on.', 'কোন যন্ত্র কোন পোর্টে তা শেখে।'] },
        { t: ['Chooses the best path using IP', 'IP দিয়ে সেরা পথ বাছাই করে'], bin: 0, why: ['Routing.', 'রাউটিং।'] },
        { t: ['Connects 24 PCs in a lab and sends data only where needed', 'ল্যাবের ২৪টি পিসি যুক্ত করে, শুধু প্রয়োজনীয় জায়গায় ডেটা পাঠায়'], bin: 1, why: ['Smart central device in a LAN.', 'LAN এর বুদ্ধিমান কেন্দ্রীয় যন্ত্র।'] },
        { t: ['Needed for internet over a telephone line', 'টেলিফোন লাইনে ইন্টারনেটের জন্য দরকার'], bin: 2, why: ['Phone lines carry analog signals.', 'টেলিফোন লাইন অ্যানালগ সংকেত বহন করে।'] }
      ]} />
      <h2>{t('The OSI model', 'OSI মডেল')}</h2>
      <Osi />
    </>
  )
}
