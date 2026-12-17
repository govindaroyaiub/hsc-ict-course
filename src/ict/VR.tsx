import { useRef, useState } from 'react'
import { T, useT } from '../lib/i18n'
import { Flips, SortGame } from './kit'

const W = 2400 // panorama width in px (360°)

/** A drawn 360° riverside scene */
function Scene({ shift = 0 }: { shift?: number }) {
  return (
    <svg width={W} height="300" viewBox={`0 0 ${W} 300`} className="pano-svg">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3f5" /><stop offset="1" stopColor="#fdf1d6" /></linearGradient>
        <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc7df" /><stop offset="1" stopColor="#4e95b8" /></linearGradient>
      </defs>
      <rect width={W} height="300" fill="url(#sky)" />
      <circle cx="300" cy="80" r="34" fill="#ffe08a" />
      {[200, 700, 1300, 1900].map(x => <g key={x} fill="#fff" opacity=".9"><ellipse cx={x} cy="60" rx="50" ry="16" /><ellipse cx={x + 36} cy="50" rx="34" ry="14" /></g>)}
      <path d={`M0 170 Q200 130 400 160 T800 150 T1200 165 T1600 145 T2000 160 T${W} 165 V200 H0Z`} fill="#9cc98e" />
      <rect y="195" width={W} height="105" fill="url(#riv)" />
      {/* village huts */}
      {[520, 1450, 2050].map(x => <g key={x}><rect x={x} y="150" width="60" height="45" fill="#c99a6b" /><path d={`M${x - 10} 152 L${x + 30} 120 L${x + 70} 152Z`} fill="#8a5a3c" /><rect x={x + 22} y="168" width="16" height="27" fill="#6b4430" /></g>)}
      {/* palms */}
      {[880, 960, 1700, 2250].map(x => <g key={x}><path d={`M${x} 195 Q${x + 6} 150 ${x - 4} 110`} stroke="#7a5534" strokeWidth="6" fill="none" /><g fill="#3f8a4a">{[-60, -20, 20, 60, 100].map(a => <ellipse key={a} cx={x - 4} cy="110" rx="34" ry="8" transform={`rotate(${a} ${x - 4} 110)`} />)}</g></g>)}
      {/* boat: foreground object, shifted for stereo */}
      <g transform={`translate(${1150 + shift} 0)`}><path d="M0 235 Q70 262 150 235 L140 252 Q70 272 10 252Z" fill="#3b2416" /><path d="M75 235 V160" stroke="#3b2416" strokeWidth="4" /><path d="M79 164 Q115 195 108 232 L79 232Z" fill="#f3e3c3" /></g>
      {/* compass labels */}
      {['N', 'E', 'S', 'W'].map((d, k) => <text key={d} x={k * 600 + 300} y="290" textAnchor="middle" className="pano-lab">{d}</text>)}
    </svg>
  )
}

function Pano() {
  const t = useT()
  const [x, setX] = useState(-900)
  const [stereo, setStereo] = useState(false)
  const drag = useRef<{ x: number; start: number } | null>(null)
  const wrap = (v: number) => ((v % W) + W) % W - W
  const deg = Math.round(((-x - 0) % W + W) % W / W * 360)
  const view = (shift: number) => (
    <div className="pano" onPointerDown={e => { drag.current = { x: e.clientX, start: x }; (e.target as Element).setPointerCapture?.(e.pointerId) }}
      onPointerMove={e => { if (drag.current) setX(drag.current.start + (e.clientX - drag.current.x)) }}
      onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }}>
      <div className="pano-strip" style={{ transform: `translateX(${wrap(x)}px)` }}><Scene shift={shift} /><Scene shift={shift} /></div>
    </div>
  )
  return (
    <div className="tool">
      <div className="tool-h">{t('Look around: drag the scene left or right', 'চারপাশে তাকাও: দৃশ্যটি বামে-ডানে টানো')}</div>
      {stereo ? <div className="stereo">{view(-14)}{view(14)}</div> : view(0)}
      <div className="row" style={{ marginTop: 10 }}>
        <button className="btn ghost" onClick={() => setX(x + 200)}>← {t('Turn left', 'বামে ঘোরো')}</button>
        <button className="btn ghost" onClick={() => setX(x - 200)}>{t('Turn right', 'ডানে ঘোরো')} →</button>
        <span className="compass">🧭 {deg}°</span>
        <button className={'btn' + (stereo ? '' : ' ghost')} onClick={() => setStereo(!stereo)}>{stereo ? t('One view', 'একটি দৃশ্য') : t('Show each eye', 'দুই চোখের দৃশ্য')}</button>
      </div>
      <p className="note">{stereo
        ? t('A headset shows each eye a slightly different picture. Look at the boat: it sits in a different place in each view. Your brain joins them and feels depth.', 'হেডসেট প্রতিটি চোখকে একটু ভিন্ন ছবি দেখায়। নৌকাটি লক্ষ্য করো: দুই দৃশ্যে এর অবস্থান আলাদা। মস্তিষ্ক দুটি মিলিয়ে গভীরতা অনুভব করে।')
        : t('In a VR headset, sensors track your head. When you turn, the picture turns with you, so it feels like you are standing there.', 'VR হেডসেটের সেন্সর মাথার নড়াচড়া বোঝে। তুমি ঘুরলে ছবিও ঘোরে, তাই মনে হয় তুমি সেখানেই দাঁড়িয়ে আছ।')}</p>
    </div>
  )
}

export default function VR() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Virtual reality (VR)</b> is a computer-made 3D world that feels real. You see it through a headset, hear it, and can move and act inside it. It is a simulated environment, not the real one.</p>}
         bn={<p className="lede"><b>ভার্চুয়াল রিয়েলিটি (VR)</b> হলো কম্পিউটারে তৈরি এমন ত্রিমাত্রিক জগৎ যা বাস্তব মনে হয়। হেডসেট দিয়ে দেখা যায়, শোনা যায়, আর এর ভেতরে চলাফেরা ও কাজ করা যায়। এটি বাস্তবের অনুকরণ, বাস্তব নয়।</p>} />
      <Pano />
      <h2>{t('What a VR system needs', 'VR সিস্টেমে যা লাগে')}</h2>
      <div className="meth3">
        <div className="box"><h3>{t('Head-mounted display', 'হেড মাউন্টেড ডিসপ্লে')}</h3><p>{t('A screen for each eye, with lenses.', 'প্রতিটি চোখের জন্য লেন্সসহ আলাদা স্ক্রিন।')}</p></div>
        <div className="box"><h3>{t('Sensors and trackers', 'সেন্সর ও ট্র্যাকার')}</h3><p>{t('Follow head and hand movement.', 'মাথা ও হাতের নড়াচড়া অনুসরণ করে।')}</p></div>
        <div className="box"><h3>{t('Controllers, gloves, software', 'কন্ট্রোলার, গ্লাভস, সফটওয়্যার')}</h3><p>{t('Let you touch and act; software builds the world.', 'স্পর্শ ও কাজ করার সুযোগ দেয়; সফটওয়্যার জগৎ তৈরি করে।')}</p></div>
      </div>
      <h2>{t('Where VR is used', 'VR কোথায় ব্যবহৃত হয়')}</h2>
      <Flips items={[
        { icon: '✈️', t: ['Pilot training', 'পাইলট প্রশিক্ষণ'], d: ['Flight simulators let pilots practise emergencies with no danger.', 'ফ্লাইট সিমুলেটরে বিপদ ছাড়াই জরুরি অবস্থার অনুশীলন।'] },
        { icon: '🩻', t: ['Medicine', 'চিকিৎসা'], d: ['Doctors practise surgery on virtual patients; therapy for fear and pain.', 'ভার্চুয়াল রোগীতে সার্জারির অনুশীলন; ভয় ও ব্যথার চিকিৎসা।'] },
        { icon: '🏛️', t: ['Education', 'শিক্ষা'], d: ['Walk inside a cell, a volcano or a museum from the classroom.', 'ক্লাসরুমে বসেই কোষ, আগ্নেয়গিরি বা জাদুঘরের ভেতরে ঘোরা।'] },
        { icon: '🏗️', t: ['Architecture', 'স্থাপত্য'], d: ['Walk through a building before it is built.', 'নির্মাণের আগেই ভবনের ভেতরে ঘুরে দেখা।'] },
        { icon: '🪖', t: ['Military', 'সামরিক'], d: ['Soldiers train for battle situations safely.', 'নিরাপদে যুদ্ধ পরিস্থিতির প্রশিক্ষণ।'] },
        { icon: '🎮', t: ['Games & entertainment', 'গেম ও বিনোদন'], d: ['Immersive games, virtual concerts and films.', 'নিমজ্জিত গেম, ভার্চুয়াল কনসার্ট ও চলচ্চিত্র।'] }
      ]} />
      <h2>{t('Good or bad? Sort the effects of VR', 'ভালো না খারাপ? VR এর প্রভাব বাছাই করো')}</h2>
      <SortGame bins={[['Positive', 'ইতিবাচক'], ['Negative', 'নেতিবাচক']]} items={[
        { t: ['Doctors practise surgery without risk to patients', 'রোগীর ঝুঁকি ছাড়াই ডাক্তাররা সার্জারি অনুশীলন করেন'], bin: 0, why: ['Safe training.', 'নিরাপদ প্রশিক্ষণ।'] },
        { t: ['Headache, eye strain and motion sickness', 'মাথাব্যথা, চোখে চাপ ও বমিভাব'], bin: 1, why: ['A known health effect of long use.', 'দীর্ঘ ব্যবহারের পরিচিত স্বাস্থ্য সমস্যা।'] },
        { t: ['Students visit places they could never travel to', 'শিক্ষার্থীরা এমন জায়গায় ঘোরে যেখানে যাওয়া সম্ভব নয়'], bin: 0, why: ['Learning by experience.', 'অভিজ্ঞতার মাধ্যমে শেখা।'] },
        { t: ['People spend less time with real friends and family', 'মানুষ আসল বন্ধু ও পরিবারকে কম সময় দেয়'], bin: 1, why: ['Social isolation.', 'সামাজিক বিচ্ছিন্নতা।'] },
        { t: ['Pilots train for emergencies safely', 'পাইলটরা নিরাপদে জরুরি অবস্থার প্রশিক্ষণ নেন'], bin: 0, why: ['No real danger.', 'কোনো আসল বিপদ নেই।'] },
        { t: ['Can become addictive, especially games', 'আসক্তি তৈরি হতে পারে, বিশেষ করে গেমে'], bin: 1, why: ['Wastes time, harms study.', 'সময় নষ্ট, পড়ার ক্ষতি।'] },
        { t: ['Equipment is expensive', 'যন্ত্রপাতি ব্যয়বহুল'], bin: 1, why: ['Not everyone can afford it.', 'সবার পক্ষে কেনা সম্ভব নয়।'] }
      ]} />
    </>
  )
}
