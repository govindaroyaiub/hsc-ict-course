import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { useTick } from './tick'
import { Flips } from './kit'

const SCALE: { e: number; icon: string; t: [string, string] }[] = [
  { e: 0, icon: '🧒', t: ['A child: about 1 m', 'একটি শিশু: প্রায় ১ মিটার'] },
  { e: -2, icon: '🐜', t: ['An ant: about 1 cm', 'একটি পিঁপড়া: প্রায় ১ সেমি'] },
  { e: -4, icon: '〰️', t: ['A hair is about 0.1 mm thick (100,000 nm)', 'একটি চুল প্রায় ০.১ মিমি পুরু (১,০০,০০০ ন্যানোমিটার)'] },
  { e: -5, icon: '🔴', t: ['A red blood cell: about 7,000 nm', 'একটি লোহিত রক্তকণিকা: প্রায় ৭,০০০ ন্যানোমিটার'] },
  { e: -7, icon: '🦠', t: ['A virus: about 100 nm. Nanotech starts here', 'একটি ভাইরাস: প্রায় ১০০ ন্যানোমিটার। এখান থেকেই ন্যানো'] },
  { e: -8, icon: '🧬', t: ['DNA is about 2.5 nm wide', 'DNA প্রায় ২.৫ ন্যানোমিটার চওড়া'] },
  { e: -9, icon: '⚛️', t: ['1 nanometre: a few atoms side by side', '১ ন্যানোমিটার: পাশাপাশি কয়েকটি পরমাণু'] }
]

function Zoom() {
  const t = useT()
  const [i, setI] = useState(0)
  const s = SCALE[i]
  return (
    <div className="tool">
      <div className="tool-h">{t('Zoom down to the nanoscale', 'ন্যানো স্কেলে জুম করো')}</div>
      <div className="zoom">
        <div className="zoom-view"><span key={i} className="zoom-ic">{s.icon}</span></div>
        <div>
          <div className="zoom-m">10<sup>{s.e}</sup> m</div>
          <p className="zoom-t">{t(s.t[0], s.t[1])}</p>
          <input type="range" min={0} max={SCALE.length - 1} value={i} onChange={e => setI(+e.target.value)} aria-label={t('Zoom level', 'জুম')} />
          <div className="row"><button className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>− {t('Zoom out', 'ছোট করো')}</button><button className="btn" disabled={i === SCALE.length - 1} onClick={() => setI(i + 1)}>+ {t('Zoom in', 'বড় করো')}</button></div>
        </div>
      </div>
      <p className="note">{t('1 nanometre = one billionth of a metre (10⁻⁹ m). Nanotechnology works with matter between about 1 and 100 nm, where materials behave in new ways.', '১ ন্যানোমিটার = এক মিটারের একশো কোটি ভাগের এক ভাগ (১০⁻⁹ মি)। প্রায় ১ থেকে ১০০ ন্যানোমিটার আকারের পদার্থ নিয়ে কাজ করাই ন্যানোপ্রযুক্তি; এই আকারে পদার্থ নতুন আচরণ করে।')}</p>
    </div>
  )
}

function Cryo() {
  const t = useT()
  const [temp, setTemp] = useState(37)
  const frozen = temp <= -40
  const ice = Math.max(0, Math.min(1, (37 - temp) / 77))
  return (
    <div className="tool">
      <div className="tool-h">{t('Cryosurgery: freeze the bad cells', 'ক্রায়োসার্জারি: ক্ষতিকর কোষ জমিয়ে দাও')}</div>
      <div className="cryo">
        <svg viewBox="0 0 220 160" className="cryo-svg">
          <rect width="220" height="160" rx="12" fill="#fbe9e4" />
          {Array.from({ length: 30 }, (_, k) => <circle key={k} cx={15 + (k % 10) * 21} cy={20 + Math.floor(k / 10) * 55 + (k % 2) * 10} r="7" fill="#f3c5ba" />)}
          <circle cx="110" cy="92" r="30" fill={frozen ? '#9aa8b0' : '#c0584b'} />
          <circle cx="110" cy="92" r={30 + ice * 14} fill="#bfe6ff" opacity={ice * 0.7} />
          <rect x="105" y="0" width="10" height="80" rx="4" fill="#7d8b93" />
          <text x="110" y="150" textAnchor="middle" className="cryo-l">{frozen ? t('tumour cells destroyed', 'টিউমার কোষ ধ্বংস') : t('tumour', 'টিউমার')}</text>
        </svg>
        <div>
          <div className={'zoom-m' + (frozen ? ' cold' : '')}>{temp}°C</div>
          <input type="range" min={-40} max={37} step={1} value={temp} onChange={e => setTemp(+e.target.value)} style={{ direction: 'rtl' }} aria-label={t('Probe temperature', 'প্রোবের তাপমাত্রা')} />
          <p className="note">{frozen ? t('At about −40°C or colder the abnormal cells freeze and die. Healthy tissue around them is barely touched.', 'প্রায় −৪০°C বা তার চেয়ে ঠান্ডায় অস্বাভাবিক কোষ জমে মারা যায়। আশপাশের সুস্থ কোষের তেমন ক্ষতি হয় না।') : t('Slide left to send liquid nitrogen or argon gas through the probe.', 'বামে টেনে প্রোবের মধ্যে তরল নাইট্রোজেন বা আর্গন গ্যাস পাঠাও।')}</p>
        </div>
      </div>
      <p className="note">{t('Computers and imaging (ultrasound, MRI) guide the probe to the exact spot and control the temperature. Used for skin cancer, warts, and tumours in the liver, prostate and more. Little bleeding and quick recovery.', 'কম্পিউটার ও ইমেজিং (আল্ট্রাসাউন্ড, MRI) প্রোবকে সঠিক জায়গায় নিয়ে যায় এবং তাপমাত্রা নিয়ন্ত্রণ করে। ত্বকের ক্যান্সার, আঁচিল এবং লিভার, প্রোস্টেট ইত্যাদির টিউমারে ব্যবহৃত হয়। রক্তপাত কম, দ্রুত সুস্থতা।')}</p>
    </div>
  )
}

const ORBITS: { r: number; s: number; n: [string, string]; h: [string, string]; ex: [string, string] }[] = [
  { r: 62, s: 3, n: ['LEO: low Earth orbit', 'LEO: নিম্ন কক্ষপথ'], h: ['160–2,000 km', '১৬০–২,০০০ কিমি'], ex: ['International Space Station, Starlink. Circles Earth in about 90 minutes.', 'আন্তর্জাতিক মহাকাশ স্টেশন, স্টারলিংক। প্রায় ৯০ মিনিটে পৃথিবী ঘোরে।'] },
  { r: 92, s: 9, n: ['MEO: medium Earth orbit', 'MEO: মধ্যম কক্ষপথ'], h: ['2,000–35,786 km', '২,০০০–৩৫,৭৮৬ কিমি'], ex: ['GPS navigation satellites. Each orbit takes about 12 hours.', 'GPS নেভিগেশন স্যাটেলাইট। প্রায় ১২ ঘণ্টায় এক পাক।'] },
  { r: 124, s: 24, n: ['GEO: geostationary orbit', 'GEO: ভূস্থির কক্ষপথ'], h: ['35,786 km', '৩৫,৭৮৬ কিমি'], ex: ['Takes 24 hours, the same as Earth, so it seems to stay still over one place. Bangabandhu Satellite-1 is here, at 119.1° East.', '২৪ ঘণ্টায় এক পাক, পৃথিবীর সমান, তাই একই জায়গার ওপর স্থির মনে হয়। বঙ্গবন্ধু স্যাটেলাইট-১ এখানে, ১১৯.১° পূর্বে।'] }
]

function Orbits() {
  const t = useT()
  const tick = useTick(60)
  const [sel, setSel] = useState(2)
  return (
    <div className="tool">
      <div className="tool-h">{t('Satellite orbits', 'স্যাটেলাইটের কক্ষপথ')}</div>
      <div className="orb">
        <svg viewBox="-150 -150 300 300" className="orb-svg">
          {ORBITS.map((o, k) => <circle key={k} r={o.r} className={'orb-ring' + (k === sel ? ' on' : '')} onClick={() => setSel(k)} />)}
          <circle r="38" fill="#7fc4e8" /><path d="M-20 -22 Q-4 -30 8 -18 Q2 -6 -12 -8 Z M4 6 Q22 2 26 16 Q14 28 2 18Z" fill="#7cc48a" />
          {ORBITS.map((o, k) => {
            const a = (tick / (o.s * 4)) % (Math.PI * 2)
            return <g key={k} transform={`translate(${Math.cos(a) * o.r} ${Math.sin(a) * o.r})`} onClick={() => setSel(k)} className="orb-sat">
              <rect x="-4" y="-4" width="8" height="8" rx="1.5" fill={k === sel ? '#e0a300' : '#3d9a78'} /><rect x="-13" y="-2" width="8" height="4" fill="#5a7fa8" /><rect x="5" y="-2" width="8" height="4" fill="#5a7fa8" />
            </g>
          })}
        </svg>
        <div>
          <div className="pills">{ORBITS.map((o, k) => <button key={k} aria-pressed={k === sel} onClick={() => setSel(k)}>{o.n[0].split(':')[0]}</button>)}</div>
          <h3>{t(ORBITS[sel].n[0], ORBITS[sel].n[1])}</h3>
          <p className="math">{t('Height: ', 'উচ্চতা: ')}{t(ORBITS[sel].h[0], ORBITS[sel].h[1])}</p>
          <p>{t(ORBITS[sel].ex[0], ORBITS[sel].ex[1])}</p>
        </div>
      </div>
    </div>
  )
}

export default function Frontier() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Nanotechnology</b> is the science of designing and controlling matter at the scale of atoms and molecules, 1 to 100 nanometres. Physicist Richard Feynman first described the idea in 1959 ("There's plenty of room at the bottom"); Norio Taniguchi coined the word in 1974.</p>}
         bn={<p className="lede">পরমাণু ও অণুর স্তরে, ১ থেকে ১০০ ন্যানোমিটার আকারে পদার্থ নকশা ও নিয়ন্ত্রণের বিজ্ঞানকে <b>ন্যানোপ্রযুক্তি</b> বলে। ১৯৫৯ সালে পদার্থবিদ রিচার্ড ফাইনম্যান প্রথম এই ধারণা দেন; ১৯৭৪ সালে নোরিও তানিগুচি শব্দটি প্রথম ব্যবহার করেন।</p>} />
      <Zoom />
      <Flips items={[
        { icon: '💻', t: ['Electronics', 'ইলেকট্রনিক্স'], d: ['Transistors only a few nanometres wide: faster, smaller chips.', 'মাত্র কয়েক ন্যানোমিটারের ট্রানজিস্টর: দ্রুত ও ছোট চিপ।'] },
        { icon: '💊', t: ['Medicine', 'চিকিৎসা'], d: ['Nanoparticles carry drugs straight to cancer cells.', 'ন্যানো কণা সরাসরি ক্যান্সার কোষে ওষুধ পৌঁছে দেয়।'] },
        { icon: '🧴', t: ['Cosmetics & clothing', 'প্রসাধনী ও পোশাক'], d: ['Sunscreen, stain-proof and anti-bacterial fabric.', 'সানস্ক্রিন, দাগ-রোধী ও জীবাণু-রোধী কাপড়।'] },
        { icon: '🔋', t: ['Energy', 'শক্তি'], d: ['Better solar cells and longer-lasting batteries.', 'উন্নত সোলার সেল ও দীর্ঘস্থায়ী ব্যাটারি।'] },
        { icon: '🚰', t: ['Water & food', 'পানি ও খাদ্য'], d: ['Nano filters clean water; nano packaging keeps food fresh.', 'ন্যানো ফিল্টারে পানি বিশুদ্ধ; ন্যানো প্যাকেজিংয়ে খাবার তাজা।'] },
        { icon: '⚠️', t: ['Risks', 'ঝুঁকি'], d: ['Tiny particles may enter the body and harm health and the environment; costly research.', 'অতি ক্ষুদ্র কণা শরীরে ঢুকে স্বাস্থ্য ও পরিবেশের ক্ষতি করতে পারে; গবেষণা ব্যয়বহুল।'] }
      ]} />
      <T en={<>
        <h2>Cryosurgery</h2>
        <p><b>Cryosurgery</b> (cryo = very cold) uses extreme cold to destroy diseased tissue. A thin probe carrying liquid nitrogen or argon gas freezes the target cells.</p>
      </>} bn={<>
        <h2>ক্রায়োসার্জারি</h2>
        <p><b>ক্রায়োসার্জারি</b> (ক্রায়ো = অতি শীতল) হলো প্রচণ্ড ঠান্ডা ব্যবহার করে রোগাক্রান্ত কোষ ধ্বংসের চিকিৎসা। তরল নাইট্রোজেন বা আর্গন গ্যাসবাহী সরু প্রোব লক্ষ্য কোষকে জমিয়ে দেয়।</p>
      </>} />
      <Cryo />
      <T en={<>
        <h2>ICT in space exploration</h2>
        <p>Rockets, satellites, space stations and rovers are all run by computers. Satellites give us TV, weather forecasts, GPS and internet in remote places. On 12 May 2018, Bangladesh launched <b>Bangabandhu Satellite-1</b>, its first communication satellite, becoming the 57th country with its own satellite.</p>
      </>} bn={<>
        <h2>মহাকাশ অভিযানে ICT</h2>
        <p>রকেট, স্যাটেলাইট, মহাকাশ স্টেশন ও রোভার সবই কম্পিউটার দিয়ে চলে। স্যাটেলাইট আমাদের টিভি, আবহাওয়ার পূর্বাভাস, GPS এবং দুর্গম এলাকায় ইন্টারনেট দেয়। ২০১৮ সালের ১২ মে বাংলাদেশ তার প্রথম যোগাযোগ স্যাটেলাইট <b>বঙ্গবন্ধু স্যাটেলাইট-১</b> উৎক্ষেপণ করে এবং নিজস্ব স্যাটেলাইটের মালিক ৫৭তম দেশ হয়।</p>
      </>} />
      <Orbits />
      <h2>{t('ICT in defence', 'প্রতিরক্ষায় ICT')}</h2>
      <Flips items={[
        { icon: '📡', t: ['Radar & surveillance', 'রাডার ও নজরদারি'], d: ['Detects aircraft, ships and missiles far away.', 'দূরের বিমান, জাহাজ ও ক্ষেপণাস্ত্র শনাক্ত করে।'] },
        { icon: '🛸', t: ['Drones', 'ড্রোন'], d: ['Unmanned aircraft watch borders and disaster zones.', 'চালকবিহীন বিমান সীমান্ত ও দুর্যোগ এলাকা পর্যবেক্ষণ করে।'] },
        { icon: '🛰️', t: ['GPS & satellite links', 'GPS ও স্যাটেলাইট যোগাযোগ'], d: ['Exact location and secure communication for forces.', 'বাহিনীর জন্য সঠিক অবস্থান ও নিরাপদ যোগাযোগ।'] },
        { icon: '🎯', t: ['Simulators', 'সিমুলেটর'], d: ['Train soldiers and pilots without real weapons.', 'আসল অস্ত্র ছাড়াই সৈনিক ও পাইলটদের প্রশিক্ষণ।'] },
        { icon: '🔐', t: ['Cyber defence', 'সাইবার প্রতিরক্ষা'], d: ['Protects national networks from hackers.', 'হ্যাকারদের হাত থেকে জাতীয় নেটওয়ার্ক রক্ষা।'] }
      ]} />
    </>
  )
}
