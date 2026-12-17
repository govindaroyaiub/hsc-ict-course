import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { Flips, SortGame } from './kit'
import { bd } from './kit'

const MARKS = [72, 85, 64, 91, 58, 77, 69, 88]
const grade = (m: number) => (m >= 80 ? 'A+' : m >= 70 ? 'A' : m >= 60 ? 'A-' : m >= 50 ? 'B' : 'C')

function DataMachine() {
  const t = useT()
  const [step, setStep] = useState(0)
  const avg = MARKS.reduce((a, b) => a + b, 0) / MARKS.length
  const steps: [string, string][] = [['Raw data', 'কাঁচা ডেটা'], ['Sort', 'সাজাও'], ['Average', 'গড় বের করো'], ['Grade', 'গ্রেড দাও']]
  const shown = step >= 1 ? [...MARKS].sort((a, b) => b - a) : MARKS
  return (
    <div className="tool">
      <div className="tool-h">{t('The information machine', 'তথ্য তৈরির যন্ত্র')}</div>
      <p className="note">{t('These are ICT marks of 8 students. On their own they say little. Process them step by step.', 'এগুলো ৮ জন শিক্ষার্থীর ICT নম্বর। শুধু সংখ্যাগুলো তেমন কিছু বলে না। ধাপে ধাপে প্রক্রিয়া করো।')}</p>
      <div className="dm">
        <div className="dm-in">{shown.map((m, k) => <span key={k} className={step >= 3 ? 'g' + grade(m).replace('+', 'p').replace('-', 'm') : ''}>{m}{step >= 3 && <small>{grade(m)}</small>}</span>)}</div>
        <div className="dm-btns">
          {steps.slice(1).map((s, k) => <button key={k} className="btn" disabled={step !== k} onClick={() => setStep(k + 1)}>{k + 1}. {t(s[0], s[1])}</button>)}
          <button className="btn ghost" onClick={() => setStep(0)}>{t('Reset', 'রিসেট')}</button>
        </div>
        <div className="dm-out">
          {step === 0 && <p>{t('Data: raw facts and figures, not yet processed.', 'ডেটা: প্রক্রিয়াকরণ হয়নি এমন কাঁচা তথ্য বা সংখ্যা।')}</p>}
          {step === 1 && <p>{t(`Highest mark ${Math.max(...MARKS)}, lowest ${Math.min(...MARKS)}.`, `সর্বোচ্চ নম্বর ${bd(Math.max(...MARKS))}, সর্বনিম্ন ${bd(Math.min(...MARKS))}।`)}</p>}
          {step === 2 && <p>{t(`Class average: ${avg.toFixed(1)}. Now it means something.`, `ক্লাসের গড়: ${bd(avg.toFixed(1))}। এবার এর অর্থ আছে।`)}</p>}
          {step === 3 && <p className="hl">{t(`Information: ${MARKS.filter(m => m >= 80).length} students got A+, average ${avg.toFixed(1)}. A teacher can act on this.`, `তথ্য: ${bd(MARKS.filter(m => m >= 80).length)} জন A+ পেয়েছে, গড় ${bd(avg.toFixed(1))}। শিক্ষক এর ভিত্তিতে সিদ্ধান্ত নিতে পারেন।`)}</p>}
        </div>
      </div>
    </div>
  )
}

const RACE: { t: [string, string]; s: number; label: [string, string] }[] = [
  { t: ['Letter by post', 'ডাকযোগে চিঠি'], s: 7 * 86400, label: ['about a week', 'প্রায় এক সপ্তাহ'] },
  { t: ['Telegram', 'টেলিগ্রাম'], s: 3 * 3600, label: ['a few hours', 'কয়েক ঘণ্টা'] },
  { t: ['Fax', 'ফ্যাক্স'], s: 60, label: ['about a minute', 'প্রায় এক মিনিট'] },
  { t: ['Email / Messenger', 'ইমেইল / মেসেঞ্জার'], s: 1, label: ['about a second', 'প্রায় এক সেকেন্ড'] }
]

function Race() {
  const t = useT()
  const [go, setGo] = useState(false)
  const max = Math.log10(RACE[0].s * 10)
  return (
    <div className="tool">
      <div className="tool-h">{t('Message race: Dhaka → London', 'বার্তার দৌড়: ঢাকা → লন্ডন')}</div>
      <div className="race">
        {RACE.map((r, k) => {
          void k
          const w = Math.max(4, (Math.log10(r.s * 10) / max) * 100)
          return (
            <div key={k} className="race-row">
              <b>{t(r.t[0], r.t[1])}</b>
              <div className="race-track"><i style={{ width: go ? `${w}%` : '0%', transitionDuration: go ? `${(w / 100) * 3}s` : '0s' }} /></div>
              <span>{t(r.label[0], r.label[1])}</span>
            </div>
          )
        })}
      </div>
      <button className="btn" onClick={() => setGo(!go)}>{go ? t('Reset', 'রিসেট') : t('Send the message', 'বার্তা পাঠাও')}</button>
      <p className="note">{t('Bar length shows how long each takes (log scale: each step is 10 times longer). Times are approximate.', 'বারের দৈর্ঘ্য সময় দেখায় (লগ স্কেল: প্রতি ধাপ ১০ গুণ বেশি)। সময়গুলো আনুমানিক।')}</p>
    </div>
  )
}

const SECTORS: { icon: string; t: [string, string]; d: [string, string] }[] = [
  { icon: '💬', t: ['Communication', 'যোগাযোগ'], d: ['Video calls, email and social media connect people across the world instantly and cheaply.', 'ভিডিও কল, ইমেইল ও সামাজিক মাধ্যমে মুহূর্তেই, কম খরচে পৃথিবীর যেকোনো প্রান্তে যোগাযোগ।'] },
  { icon: '💼', t: ['Employment', 'কর্মসংস্থান'], d: ['Freelancing and outsourcing: Bangladeshis work from home for clients abroad on platforms like Upwork and Fiverr.', 'ফ্রিল্যান্সিং ও আউটসোর্সিং: আপওয়ার্ক, ফাইভারের মতো প্ল্যাটফর্মে বিদেশি ক্লায়েন্টের কাজ ঘরে বসেই।'] },
  { icon: '🎓', t: ['Education', 'শিক্ষা'], d: ['Online classes, e-books, video lessons and multimedia classrooms; learning from anywhere.', 'অনলাইন ক্লাস, ই-বুক, ভিডিও পাঠ ও মাল্টিমিডিয়া ক্লাসরুম; যেকোনো জায়গা থেকে শেখা।'] },
  { icon: '🩺', t: ['Health care', 'স্বাস্থ্যসেবা'], d: ['Telemedicine: a village patient talks to a doctor by phone or video. Health hotline 16263 (Shastho Batayon).', 'টেলিমেডিসিন: গ্রামের রোগী ফোন বা ভিডিওতে ডাক্তারের পরামর্শ পান। স্বাস্থ্য বাতায়ন হটলাইন ১৬২৬৩।'] },
  { icon: '🔬', t: ['Research', 'গবেষণা'], d: ['Online journals, shared data and computer simulations let scientists work together across countries.', 'অনলাইন জার্নাল, শেয়ার করা ডেটা ও কম্পিউটার সিমুলেশনে বিভিন্ন দেশের বিজ্ঞানীরা একসাথে কাজ করেন।'] },
  { icon: '🗂️', t: ['Office', 'অফিস'], d: ['E-filing (e-Nothi), email and video meetings: less paper, faster decisions.', 'ই-নথি, ইমেইল ও ভিডিও মিটিং: কম কাগজ, দ্রুত সিদ্ধান্ত।'] },
  { icon: '🏠', t: ['Housing', 'বাসস্থান'], d: ['Smart homes: lights, fans, CCTV and alarms controlled from a phone.', 'স্মার্ট হোম: মোবাইল দিয়ে লাইট, ফ্যান, সিসিটিভি ও অ্যালার্ম নিয়ন্ত্রণ।'] },
  { icon: '🛒', t: ['Business & commerce', 'ব্যবসা-বাণিজ্য'], d: ['E-commerce and mobile banking (bKash, Nagad): buy, sell and pay without cash.', 'ই-কমার্স ও মোবাইল ব্যাংকিং (বিকাশ, নগদ): নগদ টাকা ছাড়াই কেনা-বেচা ও লেনদেন।'] },
  { icon: '📰', t: ['News', 'সংবাদ'], d: ['Online newspapers and news apps report events within minutes.', 'অনলাইন সংবাদপত্র ও নিউজ অ্যাপে মিনিটের মধ্যে খবর পৌঁছে যায়।'] },
  { icon: '🎮', t: ['Entertainment & social life', 'বিনোদন ও সামাজিক যোগাযোগ'], d: ['Streaming, games and social networks; friends and family stay in touch.', 'স্ট্রিমিং, গেম ও সামাজিক নেটওয়ার্ক; বন্ধু ও পরিবারের সাথে যোগাযোগ।'] },
  { icon: '🌏', t: ['Cultural exchange', 'সাংস্কৃতিক বিনিময়'], d: ['Music, food, festivals and languages are shared across countries online.', 'অনলাইনে বিভিন্ন দেশের গান, খাবার, উৎসব ও ভাষা ছড়িয়ে পড়ে।'] }
]

export default function Global() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Information</b> is data that has been processed so it has meaning. <b>Technology</b> is the use of science to make tools. <b>ICT</b> (Information and Communication Technology) is all the technology used to collect, store, process and share information: computers, phones, the internet, satellites.</p>}
         bn={<p className="lede">প্রক্রিয়াকরণের মাধ্যমে অর্থবহ করা ডেটাকে <b>তথ্য</b> বলে। বিজ্ঞানকে কাজে লাগিয়ে যন্ত্র ও কৌশল তৈরি হলো <b>প্রযুক্তি</b>। তথ্য সংগ্রহ, সংরক্ষণ, প্রক্রিয়াকরণ ও আদান-প্রদানের সব প্রযুক্তিকে একসাথে <b>তথ্য ও যোগাযোগ প্রযুক্তি (ICT)</b> বলে: কম্পিউটার, মোবাইল, ইন্টারনেট, স্যাটেলাইট।</p>} />
      <DataMachine />

      <h2>{t('The world got smaller', 'পৃথিবী ছোট হয়ে গেছে')}</h2>
      <Race />

      <T en={<>
        <h2>Global village</h2>
        <p>Because ICT lets anyone reach anyone in seconds, the whole world works like one village where neighbours know each other. Marshall McLuhan named this idea the <b>global village</b> in the 1960s. Its foundations: internet, mobile networks, satellites, computers, and people who can use them.</p>
      </>} bn={<>
        <h2>বিশ্বগ্রাম</h2>
        <p>ICT এর কারণে যে কেউ যে কারো সাথে মুহূর্তেই যোগাযোগ করতে পারে, তাই পুরো পৃথিবী একটি গ্রামের মতো হয়ে গেছে, যেখানে সবাই প্রতিবেশী। ১৯৬০ এর দশকে মার্শাল ম্যাকলুহান এই ধারণার নাম দেন <b>বিশ্বগ্রাম (Global Village)</b>। এর ভিত্তি: ইন্টারনেট, মোবাইল নেটওয়ার্ক, স্যাটেলাইট, কম্পিউটার এবং দক্ষ মানুষ।</p>
      </>} />
      <p className="note">{t('Tap each card to see how ICT changed that part of life.', 'প্রতিটি কার্ডে চাপ দিয়ে দেখো ICT জীবনের ঐ অংশে কী পরিবর্তন এনেছে।')}</p>
      <Flips items={SECTORS} />

      <h2>{t('Data or information?', 'ডেটা নাকি তথ্য?')}</h2>
      <SortGame bins={[['Data', 'ডেটা'], ['Information', 'তথ্য']]} items={[
        { t: ['72, 85, 64, 91', '৭২, ৮৫, ৬৪, ৯১'], bin: 0, why: ['Just numbers, no meaning yet.', 'শুধু সংখ্যা, এখনো অর্থ নেই।'] },
        { t: ['Rahim got the highest marks in the class', 'রহিম ক্লাসে সর্বোচ্চ নম্বর পেয়েছে'], bin: 1, why: ['Processed and meaningful.', 'প্রক্রিয়াকৃত ও অর্থবহ।'] },
        { t: ['32°C, 34°C, 31°C', '৩২°C, ৩৪°C, ৩১°C'], bin: 0, why: ['Raw readings.', 'কাঁচা পরিমাপ।'] },
        { t: ['Tomorrow will be hotter than today', 'আগামীকাল আজকের চেয়ে বেশি গরম হবে'], bin: 1, why: ['A conclusion drawn from data.', 'ডেটা থেকে পাওয়া সিদ্ধান্ত।'] },
        { t: ['A list of names in a register', 'রেজিস্টারে নামের তালিকা'], bin: 0, why: ['Unprocessed facts.', 'প্রক্রিয়াহীন তথ্যাংশ।'] },
        { t: ['45% of voters chose candidate A', '৪৫% ভোটার প্রার্থী A কে বেছে নিয়েছেন'], bin: 1, why: ['Counted and summarised.', 'গণনা ও সংক্ষেপ করা হয়েছে।'] }
      ]} />
    </>
  )
}
