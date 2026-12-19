import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, SortGame } from '../ict/kit'
import { STUDENTS } from './data'
import './a.css'

const shuffle = <X,>(a: X[]) => a.map(x => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map(p => p[1])

/** Find a roll in a paper register (one page at a time) vs ask the database */
function Race() {
  const t = useT()
  const [pages, setPages] = useState(() => shuffle(STUDENTS))
  const [target, setTarget] = useState(() => STUDENTS[Math.floor(Math.random() * STUDENTS.length)])
  const [open, setOpen] = useState<Set<number>>(new Set())
  const [db, setDb] = useState(false)
  const found = pages.some((s, k) => open.has(k) && s.roll === target.roll)
  const again = () => { setPages(shuffle(STUDENTS)); setTarget(STUDENTS[Math.floor(Math.random() * STUDENTS.length)]); setOpen(new Set()); setDb(false) }
  const n = open.size
  return (
    <div className="tool">
      <div className="tool-h">{t('Race: find one result', 'প্রতিযোগিতা: একটি ফলাফল খোঁজো')}</div>
      <p>{t(`A guardian calls the college office: “What did roll ${target.roll} get?” Find it in the paper register, one page at a time.`, `একজন অভিভাবক কলেজ অফিসে ফোন করলেন: “রোল ${bd(target.roll)} কত পেয়েছে?” কাগজের রেজিস্টারে এক পাতা করে উল্টে খুঁজে বের করো।`)}</p>
      <div className="grid2">
        <div>
          <b>📒 {t('Paper register', 'কাগজের রেজিস্টার')}</b>
          <div className="rg">
            {pages.map((s, k) => {
              const o = open.has(k), hit = o && s.roll === target.roll
              return (
                <button key={k} className={'rg-p' + (o ? ' open' : '') + (hit ? ' hit' : '')} disabled={o || found}
                  onClick={() => setOpen(new Set(open).add(k))}>
                  {o ? <><span className="m">{t(String(s.roll), bd(s.roll))}</span><small>{s.name}</small></> : <span>{t(`Page ${k + 1}`, `পাতা ${bd(k + 1)}`)}</span>}
                </button>
              )
            })}
          </div>
          <p className="math">{t(`Pages turned: ${n}`, `উল্টানো পাতা: ${bd(n)}`)}{found && ' ✓'}</p>
        </div>
        <div>
          <b>🗄️ {t('Database', 'ডেটাবেজ')}</b>
          <pre className="code">{`SELECT name, gpa FROM students\nWHERE roll = ${target.roll};`}</pre>
          <button className="btn" disabled={db} onClick={() => setDb(true)}>{t('Ask the database', 'ডেটাবেজকে জিজ্ঞেস করো')}</button>
          {db && <p className="verdict yes">{t(`${target.name}, GPA ${target.gpa.toFixed(2)}. Found in one step, even if there were 14 lakh examinees.`, `${target.name}, GPA ${bd(target.gpa.toFixed(2))}। এক ধাপেই পাওয়া গেল, পরীক্ষার্থী ১৪ লাখ হলেও।`)}</p>}
        </div>
      </div>
      {(found || db) && <button className="btn ghost small" onClick={again}>{t('Another roll', 'আরেকটি রোল')}</button>}
      <p className="note">{t('Every year about 14 lakh students sit the HSC. On result day the boards answer millions of searches, by website and SMS, because the results live in a database, not in a register.', 'প্রতি বছর প্রায় ১৪ লাখ শিক্ষার্থী HSC পরীক্ষা দেয়। ফলাফলের দিন বোর্ড ওয়েবসাইট ও SMS এ লাখ লাখ অনুসন্ধানের উত্তর দেয়, কারণ ফলাফল রেজিস্টারে নয়, ডেটাবেজে থাকে।')}</p>
    </div>
  )
}

const COLS: { k: keyof typeof STUDENTS[0]; en: string; bn: string }[] = [
  { k: 'roll', en: 'roll', bn: 'roll' }, { k: 'name', en: 'name', bn: 'name' }, { k: 'college_id', en: 'college_id', bn: 'college_id' }, { k: 'grp', en: 'grp', bn: 'grp' }, { k: 'gpa', en: 'gpa', bn: 'gpa' }
]

/** Click a column = field, click a row = record, click a cell = data item */
function Anatomy() {
  const t = useT()
  const [sel, setSel] = useState<{ c?: number; r?: number } | null>(null)
  const rows = STUDENTS.slice(0, 6)
  let msg: [string, string]
  if (!sel) msg = ['The whole grid is one table: “students”. Tap a column name, a row number or a single cell.', 'পুরো ছকটি একটি টেবিল: “students”। একটি কলামের নাম, সারির নম্বর বা একটি ঘরে চাপ দাও।']
  else if (sel.c !== undefined && sel.r !== undefined) { const v = String(rows[sel.r][COLS[sel.c].k]); msg = [`One cell, “${v}”, is a data item: a single value of one field in one record.`, `একটি ঘর, “${v}”, হলো ডেটা আইটেম: একটি রেকর্ডের একটি ফিল্ডের একক মান।`] }
  else if (sel.c !== undefined) msg = [`Column “${COLS[sel.c].en}” is a field: the same kind of fact for every student.`, `“${COLS[sel.c].en}” কলামটি একটি ফিল্ড: প্রত্যেক শিক্ষার্থীর একই ধরনের তথ্য।`]
  else { const s = rows[sel.r!]; msg = [`Row ${sel.r! + 1} is a record: everything about one student, ${s.name}.`, `${bd(sel.r! + 1)} নম্বর সারিটি একটি রেকর্ড: একজন শিক্ষার্থীর (${s.name}) সব তথ্য।`] }
  return (
    <div className="tool">
      <div className="tool-h">{t('Inside a table: field, record, data item', 'টেবিলের ভেতরে: ফিল্ড, রেকর্ড, ডেটা আইটেম')}</div>
      <div className="tscroll">
        <table className={'t anat' + (sel ? '' : ' all')}>
          <thead><tr><th />{COLS.map((c, j) => <th key={c.k}><button className={sel?.c === j && sel.r === undefined ? 'on' : ''} onClick={() => setSel({ c: j })}>{c.en}</button></th>)}</tr></thead>
          <tbody>{rows.map((s, i) => (
            <tr key={s.roll} className={sel?.r === i && sel.c === undefined ? 'rec' : ''}>
              <th><button className={sel?.r === i && sel.c === undefined ? 'on' : ''} onClick={() => setSel({ r: i })}>{t(String(i + 1), bd(i + 1))}</button></th>
              {COLS.map((c, j) => <td key={c.k} className={'m' + (sel?.c === j && sel.r === undefined ? ' fld' : '') + (sel?.c === j && sel?.r === i ? ' cell' : '')} onClick={() => setSel({ c: j, r: i })}>{String(s[c.k])}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="verdict yes" aria-live="polite">{t(msg[0], msg[1])}</p>
      {sel && <button className="btn ghost small" onClick={() => setSel(null)}>{t('Whole table', 'পুরো টেবিল')}</button>}
    </div>
  )
}

export default function Intro() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Data</b> are raw facts: <code>110104</code>, <code>4.67</code>. Processed into meaning they become <b>information</b>: “Sadia's GPA is 4.67”. A <b>database</b> is an organised collection of related data, kept so it can be found, changed and shared quickly. The software that builds and runs it is a <b>DBMS</b> (Database Management System).</p>}
         bn={<p className="lede"><b>ডেটা</b> হলো অপ্রক্রিয়াজাত তথ্য-উপাত্ত: <code>110104</code>, <code>4.67</code>। প্রক্রিয়া করে অর্থপূর্ণ করলে তা হয় <b>তথ্য (information)</b>: “সাদিয়ার GPA 4.67”। পরস্পর সম্পর্কিত ডেটার সুশৃঙ্খল সংগ্রহকে <b>ডেটাবেজ</b> বলে, যাতে দ্রুত খোঁজা, বদলানো ও শেয়ার করা যায়। যে সফটওয়্যার দিয়ে ডেটাবেজ তৈরি ও পরিচালনা করা হয় তা <b>DBMS</b> (Database Management System)।</p>} />
      <Race />

      <h2>{t('Table, field, record', 'টেবিল, ফিল্ড, রেকর্ড')}</h2>
      <T en={<p>A relational database stores data in <b>tables</b>. Each column is a <b>field</b> (attribute), each row is a <b>record</b> (tuple), and each cell holds one <b>data item</b>. Your NID card is one record in the Election Commission's citizens table.</p>}
         bn={<p>রিলেশনাল ডেটাবেজ ডেটা রাখে <b>টেবিলে</b>। প্রতিটি কলাম একটি <b>ফিল্ড</b> (অ্যাট্রিবিউট), প্রতিটি সারি একটি <b>রেকর্ড</b> (টাপল), আর প্রতিটি ঘরে থাকে একটি <b>ডেটা আইটেম</b>। তোমার NID কার্ড নির্বাচন কমিশনের নাগরিক টেবিলের একটি রেকর্ড।</p>} />
      <Anatomy />

      <h2>{t('Data or information?', 'ডেটা নাকি তথ্য?')}</h2>
      <SortGame bins={[['Data', 'ডেটা'], ['Information', 'তথ্য']]} items={[
        { t: ['01711-000000', '01711-000000'], bin: 0, why: ['Just a number; we do not know whose it is.', 'শুধু একটি নম্বর; কার, তা জানি না।'] },
        { t: ['“Train 702 Subarna Express leaves Kamalapur at 4:30 pm”', '“৭০২ সুবর্ণ এক্সপ্রেস বিকাল ৪:৩০ এ কমলাপুর ছাড়বে”'], bin: 1, why: ['Organised and meaningful.', 'সাজানো ও অর্থপূর্ণ।'] },
        { t: ['88, 82, 95, 91', '৮৮, ৮২, ৯৫, ৯১'], bin: 0, why: ['Marks without subject or name.', 'বিষয় বা নাম ছাড়া নম্বর।'] },
        { t: ['“Your bKash balance is ৳1,250”', '“আপনার বিকাশ ব্যালেন্স ৳১,২৫০”'], bin: 1, why: ['Processed from many transactions.', 'অনেক লেনদেন থেকে প্রক্রিয়াজাত।'] },
        { t: ['B+, O−, A+', 'B+, O−, A+'], bin: 0, why: ['Blood groups with no context.', 'প্রসঙ্গহীন রক্তের গ্রুপ।'] },
        { t: ['“2 of our 12 sample students got GPA 5”', '“আমাদের নমুনার ১২ জনের মধ্যে ২ জন GPA ৫ পেয়েছে”'], bin: 1, why: ['A summary that answers a question.', 'একটি প্রশ্নের উত্তর দেয় এমন সারাংশ।'] }
      ]} />

      <h2>{t('What a DBMS does', 'DBMS কী কী কাজ করে')}</h2>
      <Flips items={[
        { icon: '🏗️', t: ['Create structure', 'কাঠামো তৈরি'], d: ['Defines tables, fields and data types (roll is a number, name is text).', 'টেবিল, ফিল্ড ও ডেটা টাইপ নির্ধারণ করে (roll সংখ্যা, name টেক্সট)।'] },
        { icon: '🔎', t: ['Store & retrieve', 'সংরক্ষণ ও খোঁজা'], d: ['Saves records and finds any one in a moment, like a result by roll.', 'রেকর্ড সংরক্ষণ করে এবং মুহূর্তে খুঁজে দেয়, যেমন রোল দিয়ে ফলাফল।'] },
        { icon: '✏️', t: ['Update & delete', 'হালনাগাদ ও মুছে ফেলা'], d: ['Changes a mark after re-scrutiny, removes a closed bank account.', 'পুনঃনিরীক্ষণের পর নম্বর বদলায়, বন্ধ ব্যাংক হিসাব মুছে ফেলে।'] },
        { icon: '🔐', t: ['Security', 'নিরাপত্তা'], d: ['Only the examiner can change marks; students can only read results.', 'শুধু পরীক্ষক নম্বর বদলাতে পারেন; শিক্ষার্থী শুধু ফলাফল দেখতে পারে।'] },
        { icon: '✅', t: ['Integrity', 'শুদ্ধতা (ইন্টিগ্রিটি)'], d: ['Blocks wrong data: no GPA of 6, no two students with the same roll.', 'ভুল ডেটা আটকায়: GPA ৬ হতে পারে না, দুজনের একই রোল হতে পারে না।'] },
        { icon: '👥', t: ['Many users at once', 'একসাথে অনেক ব্যবহারকারী'], d: ['Thousands buy train tickets at the same second; no seat is sold twice.', 'একই সেকেন্ডে হাজারো মানুষ ট্রেনের টিকিট কাটে; একটি আসন দুবার বিক্রি হয় না।'] },
        { icon: '💾', t: ['Backup & recovery', 'ব্যাকআপ ও পুনরুদ্ধার'], d: ['After a power cut or crash, the bank gets its data back.', 'বিদ্যুৎ চলে গেলে বা ক্র্যাশ হলে ব্যাংক তার ডেটা ফিরে পায়।'] },
        { icon: '📊', t: ['Reports', 'রিপোর্ট'], d: ['Makes merit lists, pass rates and mark sheets from the same data.', 'একই ডেটা থেকে মেধাতালিকা, পাসের হার ও মার্কশিট তৈরি করে।'] }
      ]} />

      <h2>{t('Database software', 'ডেটাবেজ সফটওয়্যার')}</h2>
      <div className="chips">
        {[['MS Access', 'Office, small offices'], ['MySQL', 'websites'], ['Oracle', 'banks, big firms'], ['SQL Server', 'Microsoft, companies'], ['PostgreSQL', 'free, powerful'], ['SQLite', 'every phone'], ['MongoDB', 'NoSQL']].map(([n, d]) => (
          <div key={n} className="chip"><b>{n}</b><small>{t(d, ({ 'Office, small offices': 'অফিস প্যাকেজ, ছোট অফিস', 'websites': 'ওয়েবসাইট', 'banks, big firms': 'ব্যাংক, বড় প্রতিষ্ঠান', 'Microsoft, companies': 'মাইক্রোসফট, কোম্পানি', 'free, powerful': 'বিনামূল্যে, শক্তিশালী', 'every phone': 'প্রতিটি ফোনে', 'NoSQL': 'NoSQL' } as Record<string, string>)[d])}</small></div>
        ))}
      </div>

      <h2>{t('Databases around you', 'তোমার চারপাশের ডেটাবেজ')}</h2>
      <Flips items={[
        { icon: '🎓', t: ['Education board', 'শিক্ষা বোর্ড'], d: ['Registration, admit cards, results and certificates of every student.', 'প্রত্যেক শিক্ষার্থীর রেজিস্ট্রেশন, প্রবেশপত্র, ফলাফল ও সনদ।'] },
        { icon: '🪪', t: ['NID (Election Commission)', 'NID (নির্বাচন কমিশন)'], d: ['Over 12 crore voters; banks and SIM sellers check it to verify you.', '১২ কোটির বেশি ভোটার; ব্যাংক ও সিম বিক্রেতা পরিচয় যাচাইয়ে এটি দেখে।'] },
        { icon: '📱', t: ['bKash, Nagad', 'বিকাশ, নগদ'], d: ['Every account, balance and Send Money is a record.', 'প্রতিটি হিসাব, ব্যালেন্স ও সেন্ড মানি একেকটি রেকর্ড।'] },
        { icon: '🏥', t: ['Hospital', 'হাসপাতাল'], d: ['Patient history, prescriptions and test reports by patient ID.', 'রোগীর আইডি দিয়ে ইতিহাস, প্রেসক্রিপশন ও টেস্ট রিপোর্ট।'] },
        { icon: '🚆', t: ['Bangladesh Railway', 'বাংলাদেশ রেলওয়ে'], d: ['Trains, seats and tickets; the app shows which seats are free.', 'ট্রেন, আসন ও টিকিট; অ্যাপ দেখায় কোন আসন খালি।'] },
        { icon: '🛒', t: ['Daraz', 'দারাজ'], d: ['Products, prices, stock, orders and reviews.', 'পণ্য, দাম, মজুদ, অর্ডার ও রিভিউ।'] },
        { icon: '📚', t: ['College library', 'কলেজ লাইব্রেরি'], d: ['Which book, which shelf, who borrowed it, when it is due.', 'কোন বই, কোন তাকে, কে নিয়েছে, কবে ফেরত দেবে।'] },
        { icon: '🏦', t: ['Bank', 'ব্যাংক'], d: ['Accounts, deposits, loans; ATMs everywhere read the same data.', 'হিসাব, জমা, ঋণ; সব জায়গার ATM একই ডেটা পড়ে।'] }
      ]} />
    </>
  )
}
