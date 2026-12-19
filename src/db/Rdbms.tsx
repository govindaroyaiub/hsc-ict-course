import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, SortGame } from '../ict/kit'
import './b.css'

const START = { a: 5000, b: 1200 }
type St = 'ready' | 'run' | 'crash' | 'fail' | 'done'

function Transfer() {
  const t = useT()
  const [tx, setTx] = useState(true)
  const [crash, setCrash] = useState(false)
  const [amt, setAmt] = useState(1000)
  const [pos, setPos] = useState(0)
  const [st, setSt] = useState<St>('ready')
  const n = (x: number) => t(x.toLocaleString('en-IN'), bd(x.toLocaleString('en-IN')))
  const steps: { id: string; en: string; bn: string }[] = [
    ...(tx ? [{ id: 'begin', en: 'BEGIN TRANSACTION', bn: 'BEGIN TRANSACTION' }] : []),
    { id: 'debit', en: `Rina: balance − ${amt}`, bn: `রিনা: ব্যালেন্স − ${bd(amt)}` },
    { id: 'credit', en: `Karim: balance + ${amt}`, bn: `করিম: ব্যালেন্স + ${bd(amt)}` },
    ...(tx ? [{ id: 'commit', en: 'COMMIT (save for good)', bn: 'COMMIT (স্থায়ীভাবে সংরক্ষণ)' }] : [])
  ]
  const doneIds = steps.slice(0, pos).map(s => s.id)
  const debited = doneIds.includes('debit'), credited = doneIds.includes('credit')
  const rolledBack = tx && (st === 'crash' || st === 'fail')
  const a = START.a - (debited && !rolledBack ? amt : 0)
  const b = START.b + (credited && !rolledBack ? amt : 0)
  const total = a + b
  const reset = () => { setPos(0); setSt('ready') }
  const next = () => {
    if (st === 'crash' || st === 'fail' || st === 'done') return
    const s = steps[pos]
    if (s.id === 'debit' && amt > START.a) { setSt('fail'); return }
    if (s.id === 'credit' && crash) { setSt('crash'); return }
    const p = pos + 1
    setPos(p); setSt(p === steps.length ? 'done' : 'run')
  }
  const cls = (k: number) => k < pos ? 'did' : k === pos && (st === 'crash' || st === 'fail') ? 'x' : k === pos && st !== 'done' ? 'now' : ''
  return (
    <div className="tool">
      <div className="tool-h">{t('bKash transfer lab: what if the power goes out?', 'বিকাশ ট্রান্সফার ল্যাব: মাঝপথে বিদ্যুৎ চলে গেলে কী হবে?')}</div>
      <div className="row">
        <div className="pills">{[1000, 3000, 6000].map(v => <button key={v} aria-pressed={amt === v} onClick={() => { setAmt(v); reset() }}>{t(`Send ৳${v}`, `৳${bd(v)} পাঠাও`)}</button>)}</div>
      </div>
      <div className="row">
        <label className="check"><input type="checkbox" checked={tx} onChange={e => { setTx(e.target.checked); reset() }} />{t('Use a transaction', 'ট্রানজেকশন ব্যবহার করো')}</label>
        <label className="check"><input type="checkbox" checked={crash} onChange={e => { setCrash(e.target.checked); reset() }} />⚡ {t('Server crashes in the middle', 'মাঝপথে সার্ভার বন্ধ হয়ে যাবে')}</label>
      </div>
      <div className="tx-acc">
        <div className={debited && !rolledBack ? 'chg' : ''}><span>{t('Rina', 'রিনা')}</span><b>৳{n(a)}</b></div>
        <div className={credited && !rolledBack ? 'chg' : ''}><span>{t('Karim', 'করিম')}</span><b>৳{n(b)}</b></div>
        <div className={total !== START.a + START.b ? 'lost' : ''}><span>{t('Total money', 'মোট টাকা')}</span><b>৳{n(total)}</b></div>
      </div>
      <ol className="tx-steps">{steps.map((s, k) => <li key={s.id} className={cls(k)}>{t(s.en, s.bn)}</li>)}</ol>
      {st === 'crash' && (tx
        ? <p className="tx-log good">⚡ {t('Crash! On restart the database sees an unfinished transaction and does a ROLLBACK. Rina gets her money back. Nothing was half-done.', 'ক্র্যাশ! চালু হওয়ার পর ডেটাবেজ অসম্পূর্ণ ট্রানজেকশন দেখে ROLLBACK করে। রিনা টাকা ফেরত পায়। কিছুই অর্ধেক হয়নি।')}</p>
        : <p className="tx-log bad">⚡ {t(`Crash! ৳${amt} left Rina but never reached Karim. The money has vanished.`, `ক্র্যাশ! রিনার ৳${bd(amt)} কাটা গেছে কিন্তু করিমের কাছে পৌঁছায়নি। টাকা উধাও!`)}</p>)}
      {st === 'fail' && <p className="tx-log good">✗ {t(`Rina has only ৳${START.a}. A balance cannot go below zero, so the transfer is refused${tx ? ' and rolled back' : ''}.`, `রিনার আছে মাত্র ৳${bd(START.a)}। ব্যালেন্স শূন্যের নিচে যেতে পারে না, তাই ট্রান্সফার বাতিল${tx ? ' ও রোলব্যাক' : ''}।`)}</p>}
      {st === 'done' && <p className="tx-log good">✓ {t(`Transfer complete. Total is still ৳${(START.a + START.b).toLocaleString('en-IN')}.`, `ট্রান্সফার সম্পন্ন। মোট টাকা এখনো ৳${bd((START.a + START.b).toLocaleString('en-IN'))}।`)}{tx && t(' After COMMIT, even a power cut cannot undo it.', ' COMMIT এর পর বিদ্যুৎ গেলেও এটি আর মুছবে না।')}</p>}
      <div className="row">
        <button className="btn" onClick={next} disabled={st === 'crash' || st === 'fail' || st === 'done'}>{t('Next step', 'পরের ধাপ')} →</button>
        <button className="btn ghost" onClick={reset}>{t('Start again', 'আবার শুরু')}</button>
      </div>
      <p className="note">{t('Try: tick the crash box, untick “Use a transaction”, and step through. Then tick it again. Also try sending ৳6000.', 'চেষ্টা করো: ক্র্যাশের ঘরে টিক দাও, “ট্রানজেকশন ব্যবহার করো” থেকে টিক তুলে ধাপে ধাপে চালাও। তারপর আবার টিক দিয়ে দেখো। ৳৬০০০ পাঠিয়েও দেখো।')}</p>
    </div>
  )
}

const ORGS: { icon: string; en: string; bn: string; dEn: string; dBn: string; gov: boolean }[] = [
  { icon: '🪪', en: 'NID (Election Commission)', bn: 'NID (নির্বাচন কমিশন)', dEn: 'Name, parents, address, photo and fingerprints of every voter. Banks and SIM shops verify you against it.', dBn: 'প্রত্যেক ভোটারের নাম, পিতা-মাতা, ঠিকানা, ছবি ও আঙুলের ছাপ। ব্যাংক ও সিমের দোকান এর সাথে মিলিয়ে তোমাকে যাচাই করে।', gov: true },
  { icon: '🛂', en: 'Passport (DIP)', bn: 'পাসপোর্ট (পাসপোর্ট অধিদপ্তর)', dEn: 'e-passport records linked to NID; checked at the airport.', dBn: 'NID এর সাথে যুক্ত ই-পাসপোর্টের তথ্য; বিমানবন্দরে যাচাই হয়।', gov: true },
  { icon: '🚗', en: 'BRTA', bn: 'বিআরটিএ', dEn: 'Vehicle registration, owners, driving licences and fitness.', dBn: 'গাড়ির নিবন্ধন, মালিক, ড্রাইভিং লাইসেন্স ও ফিটনেস।', gov: true },
  { icon: '🗺️', en: 'Land records (e-mutation)', bn: 'ভূমি রেকর্ড (ই-নামজারি)', dEn: 'Who owns which plot (khatian, dag). Fewer fake papers and land disputes.', dBn: 'কোন জমি কার (খতিয়ান, দাগ)। জাল কাগজ ও জমির বিরোধ কমে।', gov: true },
  { icon: '🎓', en: 'Education boards', bn: 'শিক্ষা বোর্ড', dEn: 'Registration, exam results and certificates of millions of students.', dBn: 'লাখো শিক্ষার্থীর রেজিস্ট্রেশন, পরীক্ষার ফলাফল ও সনদ।', gov: true },
  { icon: '🏦', en: 'Banks', bn: 'ব্যাংক', dEn: 'Accounts, every deposit and withdrawal, loans, ATM cards.', dBn: 'অ্যাকাউন্ট, প্রতিটি জমা-উত্তোলন, ঋণ, এটিএম কার্ড।', gov: false },
  { icon: '📶', en: 'Mobile operators (Grameenphone, Robi…)', bn: 'মোবাইল অপারেটর (গ্রামীণফোন, রবি…)', dEn: 'Subscribers, balance, call and data records for billing.', dBn: 'গ্রাহক, ব্যালেন্স, বিলের জন্য কল ও ডেটার রেকর্ড।', gov: false },
  { icon: '🛒', en: 'Online shops (Daraz…)', bn: 'অনলাইন শপ (দারাজ…)', dEn: 'Products, stock, customers, orders and deliveries.', dBn: 'পণ্য, স্টক, ক্রেতা, অর্ডার ও ডেলিভারি।', gov: false }
]

export default function Rdbms() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">An <b>RDBMS</b> (Relational Database Management System) stores data in <b>tables</b> that are linked to each other by <b>keys</b>, and is used through <b>SQL</b>. The idea came from E. F. Codd in 1970. Popular ones: <b>Oracle, MySQL, Microsoft SQL Server, PostgreSQL, SQLite, MS Access</b>.</p>}
         bn={<p className="lede"><b>RDBMS</b> (Relational Database Management System) ডেটাকে <b>টেবিলে</b> রাখে, টেবিলগুলো <b>কি</b> দিয়ে পরস্পর যুক্ত থাকে এবং <b>SQL</b> দিয়ে ব্যবহার করা হয়। ধারণাটি ১৯৭০ সালে ই. এফ. কড দেন। জনপ্রিয় কয়েকটি: <b>Oracle, MySQL, Microsoft SQL Server, PostgreSQL, SQLite, MS Access</b>।</p>} />

      <h2>{t('Features of an RDBMS', 'RDBMS এর বৈশিষ্ট্য')}</h2>
      <Flips items={[
        { icon: '▦', t: ['Data in tables', 'টেবিলে ডেটা'], d: ['Rows (records) and columns (fields), like the board result table.', 'সারি (রেকর্ড) ও কলাম (ফিল্ড), বোর্ডের ফলাফলের টেবিলের মতো।'] },
        { icon: '🔗', t: ['Relations by keys', 'কি দিয়ে সম্পর্ক'], d: ['Primary and foreign keys connect tables: student → college.', 'প্রাইমারি ও ফরেন কি টেবিল যুক্ত করে: শিক্ষার্থী → কলেজ।'] },
        { icon: '⌨️', t: ['SQL', 'SQL'], d: ['One standard language to create, read, change and delete data.', 'ডেটা তৈরি, পড়া, বদলানো ও মোছার একটি আদর্শ ভাষা।'] },
        { icon: '✂️', t: ['Less duplicate data', 'কম পুনরাবৃত্তি'], d: ['A college name is stored once, not with every student (normalisation).', 'কলেজের নাম একবারই রাখা হয়, প্রতিটি শিক্ষার্থীর সাথে নয় (নর্মালাইজেশন)।'] },
        { icon: '✅', t: ['Integrity rules', 'ইন্টিগ্রিটি নিয়ম'], d: ['NOT NULL, UNIQUE, CHECK and foreign keys stop wrong data getting in.', 'NOT NULL, UNIQUE, CHECK ও ফরেন কি ভুল ডেটা ঢুকতে দেয় না।'] },
        { icon: '👥', t: ['Many users at once', 'একসাথে অনেক ব্যবহারকারী'], d: ['Thousands check results at the same time without mixing up data.', 'হাজারো মানুষ একসাথে ফলাফল দেখে, ডেটা এলোমেলো হয় না।'] },
        { icon: '🛡️', t: ['Security', 'নিরাপত্তা'], d: ['Users, passwords and permissions (GRANT, REVOKE).', 'ব্যবহারকারী, পাসওয়ার্ড ও অনুমতি (GRANT, REVOKE)।'] },
        { icon: '♻️', t: ['Backup & recovery', 'ব্যাকআপ ও রিকভারি'], d: ['Restores data after a crash, using transactions and logs.', 'ট্রানজেকশন ও লগ ব্যবহার করে ক্র্যাশের পর ডেটা ফিরিয়ে আনে।'] }
      ]} />

      <h2>{t('Corporate and government databases', 'কর্পোরেট ও সরকারি ডেটাবেজ')}</h2>
      <T en={<p>A <b>corporate database</b> is the central database of a company: one place for customers, products, sales and staff, shared by every branch. A <b>government database</b> holds data about citizens and public services, and makes e-services possible.</p>}
         bn={<p><b>কর্পোরেট ডেটাবেজ</b> হলো একটি প্রতিষ্ঠানের কেন্দ্রীয় ডেটাবেজ: গ্রাহক, পণ্য, বিক্রি ও কর্মীর তথ্য এক জায়গায়, সব শাখা ব্যবহার করে। <b>সরকারি ডেটাবেজে</b> নাগরিক ও সরকারি সেবার তথ্য থাকে, যা ই-সেবা সম্ভব করে।</p>} />
      <div className="org-grid">
        {ORGS.map(o => <div key={o.en} className="box"><b>{o.icon} {t(o.en, o.bn)}</b><small>{o.gov ? t('Government', 'সরকারি') : t('Corporate', 'কর্পোরেট')} · {t(o.dEn, o.dBn)}</small></div>)}
      </div>

      <h2>{t('Transactions', 'ট্রানজেকশন')}</h2>
      <T en={<p>A <b>transaction</b> is a group of steps that must happen <b>all together or not at all</b>. Sending money on bKash is two steps: take from one account, add to the other. Doing only one of them would be a disaster.</p>}
         bn={<p><b>ট্রানজেকশন</b> হলো কয়েকটি ধাপের একটি দল, যা হয় <b>সবগুলো একসাথে ঘটবে, নয়তো একটিও না</b>। বিকাশে টাকা পাঠানো দুটি ধাপ: এক অ্যাকাউন্ট থেকে কাটা, অন্যটিতে যোগ করা। শুধু একটি ঘটলে মহাবিপদ।</p>} />
      <Transfer />

      <h2>{t('ACID: four promises of a transaction', 'ACID: ট্রানজেকশনের চারটি প্রতিশ্রুতি')}</h2>
      <Flips items={[
        { icon: 'A', t: ['Atomicity', 'অ্যাটমিসিটি'], d: ['All or nothing. If the server crashes after taking Rina\'s money, everything is rolled back.', 'সব অথবা কিছুই না। রিনার টাকা কাটার পর সার্ভার বন্ধ হলে সব রোলব্যাক হয়।'] },
        { icon: 'C', t: ['Consistency', 'কনসিস্টেন্সি'], d: ['Rules always hold: a balance never goes negative, the total money stays the same.', 'নিয়ম সবসময় মানা হয়: ব্যালেন্স কখনো ঋণাত্মক নয়, মোট টাকা একই থাকে।'] },
        { icon: 'I', t: ['Isolation', 'আইসোলেশন'], d: ['Two people booking the last train seat on Rail Sheba at the same moment cannot both get it.', 'রেল সেবায় একই মুহূর্তে দুজন শেষ আসনটি বুক করলে দুজনেই পাবে না।'] },
        { icon: 'D', t: ['Durability', 'ডিউরেবিলিটি'], d: ['Once you get the “Transaction successful” SMS, a power cut cannot undo it.', '“লেনদেন সফল” SMS আসার পর বিদ্যুৎ গেলেও তা আর মুছবে না।'] }
      ]} />
      <h3>{t('Which property?', 'কোন বৈশিষ্ট্য?')}</h3>
      <SortGame bins={[['Atomicity', 'অ্যাটমিসিটি'], ['Consistency', 'কনসিস্টেন্সি'], ['Isolation', 'আইসোলেশন'], ['Durability', 'ডিউরেবিলিটি']]} items={[
        { t: ['Money left one account but the app crashed, so it was returned', 'টাকা কাটা গেল কিন্তু অ্যাপ ক্র্যাশ করল, তাই ফেরত এল'], bin: 0, why: ['A half-done transaction is undone.', 'অর্ধেক হওয়া ট্রানজেকশন বাতিল।'] },
        { t: ['You cannot send ৳6000 when you have only ৳5000', '৳৫০০০ থাকলে ৳৬০০০ পাঠানো যায় না'], bin: 1, why: ['The balance rule must hold.', 'ব্যালেন্সের নিয়ম মানতে হবে।'] },
        { t: ['Two cashiers update the same account at once without mixing results', 'দুজন ক্যাশিয়ার একসাথে একই অ্যাকাউন্ট আপডেট করলেও ফল এলোমেলো হয় না'], bin: 2, why: ['Each runs as if alone.', 'প্রতিটি যেন একা চলছে।'] },
        { t: ['Your result stays published after the board server restarts', 'বোর্ডের সার্ভার রিস্টার্ট হলেও প্রকাশিত ফলাফল থেকে যায়'], bin: 3, why: ['Committed data is permanent.', 'কমিট হওয়া ডেটা স্থায়ী।'] },
        { t: ['Last Padma Bridge bus seat sold to only one of two buyers', 'পদ্মা সেতুর বাসের শেষ আসন দুজনের মধ্যে শুধু একজন পেল'], bin: 2, why: ['Simultaneous transactions do not interfere.', 'একসাথে চলা ট্রানজেকশন পরস্পরকে প্রভাবিত করে না।'] },
        { t: ['A mark must be between 0 and 100', 'নম্বর ০ থেকে ১০০ এর মধ্যে হতে হবে'], bin: 1, why: ['A CHECK rule keeps data valid.', 'CHECK নিয়ম ডেটা সঠিক রাখে।'] }
      ]} />
    </>
  )
}
