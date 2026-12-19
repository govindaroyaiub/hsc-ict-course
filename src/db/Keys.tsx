import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, SortGame } from '../ict/kit'
import { COLLEGES, STUDENTS } from './data'
import './a.css'

/** Results from three boards: rolls repeat across boards, names repeat, one birth registration is missing */
const ALL = [
  { board: 'Dhaka', roll: 110101, name: 'Rahim Uddin', gpa: '5.00', birth_reg: '20065812345' },
  { board: 'Dhaka', roll: 110102, name: 'Nusrat Jahan', gpa: '4.83', birth_reg: '20062698741' },
  { board: 'Rajshahi', roll: 110101, name: 'Sadia Islam', gpa: '4.67', birth_reg: '20068124570' },
  { board: 'Rajshahi', roll: 110102, name: 'Rahim Uddin', gpa: '3.92', birth_reg: '' },
  { board: 'Chattogram', roll: 110101, name: 'Tanvir Hasan', gpa: '4.25', birth_reg: '20061532698' },
  { board: 'Chattogram', roll: 110103, name: 'Mim Akter', gpa: '5.00', birth_reg: '20063378102' },
  { board: 'Dhaka', roll: 110103, name: 'Arif Hossain', gpa: '4.67', birth_reg: '20064419023' }
]
type Row = typeof ALL[0]
type Col = keyof Row
const COLS: Col[] = ['board', 'roll', 'name', 'gpa', 'birth_reg']

/** Pick one or more columns as the primary key; the checker shows duplicates and empty values */
function KeyPicker() {
  const t = useT()
  const [pick, setPick] = useState<Col[]>(['roll'])
  const keyOf = (r: Row) => pick.map(c => r[c]).join(' + ')
  const empty = ALL.map(r => pick.some(c => r[c] === ''))
  const count: Record<string, number> = {}
  ALL.forEach((r, i) => { if (!empty[i]) { const k = keyOf(r); count[k] = (count[k] || 0) + 1 } })
  const dup = ALL.map((r, i) => !empty[i] && count[keyOf(r)] > 1)
  const nDup = dup.filter(Boolean).length, nEmpty = empty.filter(Boolean).length
  const ok = pick.length > 0 && nDup === 0 && nEmpty === 0
  const toggle = (c: Col) => setPick(pick.includes(c) ? pick.filter(x => x !== c) : COLS.filter(x => x === c || pick.includes(x)))
  let verdict: [string, string]
  if (!pick.length) verdict = ['Pick at least one column.', 'অন্তত একটি কলাম বেছে নাও।']
  else if (nEmpty) verdict = [`✗ ${nEmpty} record(s) have no value here. A primary key can never be empty (NULL).`, `✗ ${bd(nEmpty)} টি রেকর্ডে এখানে কোনো মান নেই। প্রাইমারি কি কখনো ফাঁকা (NULL) হতে পারে না।`]
  else if (nDup) verdict = [`✗ ${nDup} records share a value. A primary key must be unique.`, `✗ ${bd(nDup)} টি রেকর্ডের মান একই। প্রাইমারি কি অবশ্যই অনন্য (ইউনিক) হতে হবে।`]
  else if (pick.length > 1) verdict = [`✓ ${pick.join(' + ')} works together. A key made of two or more fields is a composite primary key.`, `✓ ${pick.join(' + ')} একসাথে কাজ করে। দুই বা ততোধিক ফিল্ড মিলে তৈরি কি হলো কম্পোজিট প্রাইমারি কি।`]
  else verdict = [`✓ ${pick[0]} is unique and never empty here, so it can be the primary key.`, `✓ এখানে ${pick[0]} অনন্য এবং কখনো ফাঁকা নয়, তাই এটি প্রাইমারি কি হতে পারে।`]
  return (
    <div className="tool">
      <div className="tool-h">{t('Key lab: results from all boards in one table', 'কি ল্যাব: সব বোর্ডের ফলাফল এক টেবিলে')}</div>
      <p>{t('Tap column names to choose the primary key. Tap more than one to combine them.', 'প্রাইমারি কি বাছাই করতে কলামের নামে চাপ দাও। একাধিক বাছলে সেগুলো একসাথে মিলবে।')}</p>
      <div className="pills">{COLS.map(c => <button key={c} aria-pressed={pick.includes(c)} onClick={() => toggle(c)}>🔑 {c}</button>)}</div>
      <div className="tscroll">
        <table className="t kp">
          <thead><tr>{COLS.map(c => <th key={c} className={pick.includes(c) ? 'pk' : ''}>{c}</th>)}</tr></thead>
          <tbody>{ALL.map((r, i) => (
            <tr key={i} className={empty[i] ? 'emp' : dup[i] ? 'dup' : ''}>
              {COLS.map(c => <td key={c} className={'m' + (pick.includes(c) ? ' pk' : '')}>{r[c] === '' ? <i className="sq-null">NULL</i> : r[c]}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className={'verdict ' + (ok ? 'yes' : 'no')} aria-live="polite">{t(verdict[0], verdict[1])}</p>
      <p className="note">{t('Each board numbers its own students, so roll 110101 exists in Dhaka, Rajshahi and Chattogram. That is why the board name is printed next to the roll on every admit card.', 'প্রতিটি বোর্ড নিজের মতো রোল দেয়, তাই 110101 রোল ঢাকা, রাজশাহী ও চট্টগ্রাম তিন বোর্ডেই আছে। এজন্যই প্রতিটি প্রবেশপত্রে রোলের পাশে বোর্ডের নাম লেখা থাকে।')}</p>
    </div>
  )
}

/** Tap a student: the foreign key college_id points to one row of colleges */
function ForeignKey() {
  const t = useT()
  const [sel, setSel] = useState(0)
  const [tried, setTried] = useState(false)
  const rows = STUDENTS.slice(0, 6)
  const cid = rows[sel].college_id
  const col = COLLEGES.find(c => c.college_id === cid)!
  return (
    <div className="tool">
      <div className="tool-h">{t('Foreign key: follow the link', 'ফরেন কি: লিংক ধরে চলো')}</div>
      <div className="grid2">
        <div className="tscroll">
          <b className="m">students</b>
          <table className="t small fk">
            <thead><tr><th>roll 🔑</th><th>name</th><th>college_id 🔗</th></tr></thead>
            <tbody>{rows.map((s, i) => (
              <tr key={s.roll} className={sel === i ? 'on' : ''}>
                <td className="m"><button className="rowb" onClick={() => setSel(i)}>{s.roll}</button></td><td>{s.name}</td><td className="m">{s.college_id}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <div className="tscroll">
          <b className="m">colleges</b>
          <table className="t small fk">
            <thead><tr><th>college_id 🔑</th><th>name</th></tr></thead>
            <tbody>{COLLEGES.map(c => (
              <tr key={c.college_id} className={cid === c.college_id ? 'on' : ''}><td className="m">{c.college_id}</td><td>{c.name}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div>
      <p className="verdict yes" aria-live="polite">{t(`${rows[sel].name}'s college_id is ${cid}. In the colleges table, ${cid} is the primary key of ${col.name}.`, `${rows[sel].name} এর college_id ${bd(cid)}। colleges টেবিলে ${bd(cid)} হলো ${col.name} এর প্রাইমারি কি।`)}</p>
      <button className="btn ghost small" onClick={() => setTried(true)}>{t('Try: admit a student to college 109', 'চেষ্টা করো: কলেজ ১০৯ এ শিক্ষার্থী ভর্তি')}</button>
      {tried && <p className="verdict no">{t('✗ Rejected. No college has id 109, so the foreign key refuses the row. This rule is called referential integrity.', '✗ বাতিল। ১০৯ আইডির কোনো কলেজ নেই, তাই ফরেন কি সারিটি নিতে দেয় না। এই নিয়মকে রেফারেনশিয়াল ইন্টিগ্রিটি বলে।')}</p>}
      <p className="note">{t('Tap a roll number.', 'একটি রোল নম্বরে চাপ দাও।')}</p>
    </div>
  )
}

export default function Keys() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">A <b>key</b> is a field (or group of fields) used to identify records and link tables. The <b>primary key</b> identifies every record uniquely and can never be empty, like your <b>NID number</b>: no two citizens share one. A <b>composite primary key</b> uses two or more fields together. A <b>foreign key</b> is a field in one table that is the primary key of another table.</p>}
         bn={<p className="lede"><b>কি (key)</b> হলো এমন ফিল্ড (বা কয়েকটি ফিল্ড), যা দিয়ে রেকর্ড শনাক্ত করা ও টেবিল যুক্ত করা হয়। <b>প্রাইমারি কি</b> প্রতিটি রেকর্ডকে আলাদাভাবে চেনায় এবং কখনো ফাঁকা হয় না, যেমন তোমার <b>NID নম্বর</b>: দুজন নাগরিকের একই নম্বর হয় না। দুই বা ততোধিক ফিল্ড মিলে তৈরি হয় <b>কম্পোজিট প্রাইমারি কি</b>। এক টেবিলের যে ফিল্ড অন্য টেবিলের প্রাইমারি কি, তাকে <b>ফরেন কি</b> বলে।</p>} />
      <KeyPicker />

      <h2>{t('Good primary key?', 'ভালো প্রাইমারি কি?')}</h2>
      <SortGame bins={[['Good primary key', 'ভালো প্রাইমারি কি'], ['Not on its own', 'একা যথেষ্ট নয়']]} items={[
        { t: ['NID number in the citizens table', 'নাগরিক টেবিলে NID নম্বর'], bin: 0, why: ['Unique for every citizen.', 'প্রতিটি নাগরিকের জন্য অনন্য।'] },
        { t: ['Student name', 'শিক্ষার্থীর নাম'], bin: 1, why: ['Many people are called Rahim Uddin.', 'অনেকের নামই রহিম উদ্দিন।'] },
        { t: ['Mobile number for a bKash account', 'বিকাশ হিসাবে মোবাইল নম্বর'], bin: 0, why: ['One account per number.', 'প্রতি নম্বরে একটি হিসাব।'] },
        { t: ['Seat number on Bangladesh Railway', 'বাংলাদেশ রেলওয়েতে আসন নম্বর'], bin: 1, why: ['Seat KA-12 exists on every train, every day. Use train + date + seat (composite).', 'KA-12 আসন প্রতিটি ট্রেনে প্রতিদিন থাকে। ট্রেন + তারিখ + আসন (কম্পোজিট) লাগবে।'] },
        { t: ['Date of birth', 'জন্ম তারিখ'], bin: 1, why: ['Thousands share a birthday.', 'হাজারো মানুষের একই জন্মদিন।'] },
        { t: ['Passport number', 'পাসপোর্ট নম্বর'], bin: 0, why: ['Issued once, never repeated.', 'একবারই দেওয়া হয়, পুনরাবৃত্তি হয় না।'] },
        { t: ['Daraz order ID', 'দারাজ অর্ডার আইডি'], bin: 0, why: ['Generated uniquely for each order.', 'প্রতিটি অর্ডারের জন্য আলাদা তৈরি হয়।'] },
        { t: ['Roll number in a table of all boards', 'সব বোর্ডের টেবিলে রোল নম্বর'], bin: 1, why: ['Repeats across boards; use board + roll.', 'বোর্ডভেদে পুনরাবৃত্তি হয়; বোর্ড + রোল লাগবে।'] }
      ]} />

      <h2>{t('Foreign key', 'ফরেন কি')}</h2>
      <T en={<p>We do not copy the college's name and district into every student's record. We store just <code>college_id</code>, which points to the college's record. Change the college's name once and every student sees it. The foreign key also stops links to records that do not exist.</p>}
         bn={<p>প্রতিটি শিক্ষার্থীর রেকর্ডে কলেজের নাম ও জেলা বারবার লেখা হয় না। শুধু <code>college_id</code> রাখা হয়, যা কলেজের রেকর্ডের দিকে নির্দেশ করে। কলেজের নাম একবার বদলালেই সব শিক্ষার্থীর ক্ষেত্রে বদলে যায়। ফরেন কি অস্তিত্বহীন রেকর্ডের সাথে সংযোগও আটকায়।</p>} />
      <ForeignKey />

      <h2>{t('Primary key vs foreign key', 'প্রাইমারি কি বনাম ফরেন কি')}</h2>
      <div className="tscroll">
        <table className="t left">
          <thead><tr><th>{t('Primary key', 'প্রাইমারি কি')}</th><th>{t('Foreign key', 'ফরেন কি')}</th></tr></thead>
          <tbody>
            {[
              ['Identifies each record of its own table.', 'নিজের টেবিলের প্রতিটি রেকর্ড শনাক্ত করে।', 'Links a record to a record in another table.', 'একটি রেকর্ডকে অন্য টেবিলের রেকর্ডের সাথে যুক্ত করে।'],
              ['Must be unique.', 'অবশ্যই অনন্য।', 'Can repeat (many students, one college).', 'পুনরাবৃত্তি হতে পারে (অনেক শিক্ষার্থী, এক কলেজ)।'],
              ['Can never be NULL.', 'কখনো NULL হতে পারে না।', 'Can be NULL if the link is optional.', 'সংযোগ ঐচ্ছিক হলে NULL হতে পারে।'],
              ['Only one per table.', 'প্রতি টেবিলে একটি।', 'A table can have several.', 'একটি টেবিলে কয়েকটি থাকতে পারে।'],
              ['Example: colleges.college_id', 'উদাহরণ: colleges.college_id', 'Example: students.college_id', 'উদাহরণ: students.college_id']
            ].map((r, i) => <tr key={i}><td>{t(r[0], r[1])}</td><td>{t(r[2], r[3])}</td></tr>)}
          </tbody>
        </table>
      </div>
      <div className="tip">{t('Other keys you may meet: a candidate key is any field that could be the primary key (NID, passport no., mobile). The one chosen is the primary key; the rest are alternate keys.', 'আরও কিছু কি: যে ফিল্ডগুলো প্রাইমারি কি হতে পারত সেগুলো ক্যান্ডিডেট কি (NID, পাসপোর্ট নম্বর, মোবাইল)। যেটি বেছে নেওয়া হয় সেটি প্রাইমারি কি; বাকিগুলো অল্টারনেট কি।')}</div>
    </>
  )
}
