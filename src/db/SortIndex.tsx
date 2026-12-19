import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, SortGame } from '../ict/kit'
import { STUDENTS } from './data'
import './a.css'

const ROWS = STUDENTS.slice(0, 8).map((s, i) => ({ rec: i + 1, ...s }))
type F = 'name' | 'gpa'

/** Same table: physically sorted, or left alone with a separate index */
function SortVsIndex() {
  const t = useT()
  const [mode, setMode] = useState<'orig' | 'sort' | 'index'>('orig')
  const [f, setF] = useState<F>('name')
  const [hit, setHit] = useState<number | null>(null)
  const cmp = (a: typeof ROWS[0], b: typeof ROWS[0]) => f === 'name' ? a.name.localeCompare(b.name) : b.gpa - a.gpa || a.rec - b.rec
  const sorted = [...ROWS].sort(cmp)
  const table = mode === 'sort' ? sorted : ROWS
  const fl = f === 'name' ? t('name (A→Z)', 'name (A→Z)') : t('gpa (high→low)', 'gpa (বড়→ছোট)')
  return (
    <div className="tool">
      <div className="tool-h">{t('Sort the table, or build an index?', 'টেবিল সর্ট করবে, নাকি ইনডেক্স বানাবে?')}</div>
      <div className="row">
        <div className="pills">
          <button aria-pressed={mode === 'orig'} onClick={() => { setMode('orig'); setHit(null) }}>{t('As entered', 'যেভাবে লেখা')}</button>
          <button aria-pressed={mode === 'sort'} onClick={() => { setMode('sort'); setHit(null) }}>{t('Sort', 'সর্ট')}</button>
          <button aria-pressed={mode === 'index'} onClick={() => { setMode('index'); setHit(null) }}>{t('Index', 'ইনডেক্স')}</button>
        </div>
        <div className="pills">
          <button aria-pressed={f === 'name'} onClick={() => { setF('name'); setHit(null) }}>name</button>
          <button aria-pressed={f === 'gpa'} onClick={() => { setF('gpa'); setHit(null) }}>gpa</button>
        </div>
      </div>
      <div className={mode === 'index' ? 'ix-wrap' : ''}>
        {mode === 'index' && (
          <div className="ix">
            <b>{t(`Index on ${f}`, `${f} এর ইনডেক্স`)}</b>
            <table className="t small">
              <thead><tr><th>{f}</th><th>{t('rec →', 'রেকর্ড →')}</th></tr></thead>
              <tbody>{sorted.map(r => (
                <tr key={r.rec} className={hit === r.rec ? 'on' : ''}>
                  <td className="m"><button className="rowb" onClick={() => setHit(r.rec)}>{f === 'name' ? r.name : r.gpa.toFixed(2)}</button></td>
                  <td className="m">{t(String(r.rec), bd(r.rec))}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
        <div className="tscroll">
          <b>{t('Table on disk', 'ডিস্কে টেবিল')}</b>
          <table className="t small left">
            <thead><tr><th>{t('rec', 'রেকর্ড')}</th><th>roll</th><th>name</th><th>gpa</th></tr></thead>
            <tbody>{table.map((r, i) => (
              <tr key={r.rec} className={'sx-r' + (hit === r.rec ? ' on' : '')}>
                <td className="m">{t(String(mode === 'sort' ? i + 1 : r.rec), bd(mode === 'sort' ? i + 1 : r.rec))}</td>
                <td className="m">{r.roll}</td><td>{r.name}</td><td className="m">{r.gpa.toFixed(2)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
      <p className="verdict yes" aria-live="polite">{
        mode === 'orig' ? t('Records are stored in the order they were typed in.', 'রেকর্ডগুলো যে ক্রমে লেখা হয়েছিল সেভাবেই আছে।')
          : mode === 'sort' ? t(`Sorting rewrote the whole table in ${fl} order. The old order is gone, and the table can be in only one order at a time.`, `সর্ট করায় পুরো টেবিল ${fl} ক্রমে নতুন করে লেখা হলো। আগের ক্রম হারিয়ে গেছে, আর টেবিল একসাথে একটিই ক্রমে থাকতে পারে।`)
            : t(`The table did not move. A small separate index keeps ${fl} in order with a pointer (record number) to each row. Tap an index entry.`, `টেবিল একটুও নড়েনি। আলাদা একটি ছোট ইনডেক্স ${fl} ক্রমে সাজানো থাকে, প্রতিটির সাথে সারির পয়েন্টার (রেকর্ড নম্বর)। ইনডেক্সের একটি ঘরে চাপ দাও।`)
      }</p>
    </div>
  )
}

const ROLLS = Array.from({ length: 16 }, (_, i) => 110101 + i * 7)
const shuffle = <X,>(a: X[]) => a.map(x => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map(p => p[1])

/** Step-by-step: scan an unsorted table vs binary search on an index */
function Search() {
  const t = useT()
  const [messy, setMessy] = useState(() => shuffle(ROLLS))
  const [target, setTarget] = useState(() => ROLLS[Math.floor(Math.random() * 16)])
  const [li, setLi] = useState(0)
  const [b, setB] = useState({ lo: 0, hi: 15, steps: 0, seen: [] as number[] })
  const linDone = messy[li] === target
  const mid = (b.lo + b.hi) >> 1
  const binDone = b.seen.length > 0 && ROLLS[b.seen[b.seen.length - 1]] === target
  const stepLin = () => { if (!linDone) setLi(li + 1) }
  const stepBin = () => {
    if (binDone) return
    const v = ROLLS[mid]
    setB(v === target ? { ...b, steps: b.steps + 1, seen: [...b.seen, mid] } : v < target ? { lo: mid + 1, hi: b.hi, steps: b.steps + 1, seen: [...b.seen, mid] } : { lo: b.lo, hi: mid - 1, steps: b.steps + 1, seen: [...b.seen, mid] })
  }
  const again = () => { setMessy(shuffle(ROLLS)); setTarget(ROLLS[Math.floor(Math.random() * 16)]); setLi(0); setB({ lo: 0, hi: 15, steps: 0, seen: [] }) }
  return (
    <div className="tool">
      <div className="tool-h">{t(`Find roll ${target}`, `রোল ${bd(target)} খোঁজো`)}</div>
      <div className="grid2">
        <div>
          <b>{t('Unsorted table: check one by one', 'অসাজানো টেবিল: একে একে দেখো')}</b>
          <div className="sx">{messy.map((r, i) => <span key={i} className={i < li ? 'gone' : i === li ? (linDone ? 'hit' : 'cur') : ''}>{r}</span>)}</div>
          <p className="math">{t(`Steps: ${li + 1}`, `ধাপ: ${bd(li + 1)}`)}{linDone && ' ✓'}</p>
          <button className="btn small" disabled={linDone} onClick={stepLin}>{t('Next row', 'পরের সারি')}</button>
        </div>
        <div>
          <b>{t('Index: open the middle, drop half', 'ইনডেক্স: মাঝখানে দেখো, অর্ধেক বাদ')}</b>
          <div className="sx">{ROLLS.map((r, i) => <span key={i} className={b.seen.includes(i) ? (r === target ? 'hit' : 'gone') : i < b.lo || i > b.hi ? 'gone' : !binDone && i === mid ? 'cur' : ''}>{r}</span>)}</div>
          <p className="math">{t(`Steps: ${b.steps}`, `ধাপ: ${bd(b.steps)}`)}{binDone && ' ✓'}</p>
          <button className="btn small" disabled={binDone} onClick={stepBin}>{t('Check middle', 'মাঝেরটি দেখো')}</button>
        </div>
      </div>
      {linDone && binDone && <button className="btn ghost small" onClick={again}>{t('Another roll', 'আরেকটি রোল')}</button>}
      <p className="note">{t('Highlighted = the one being checked. Faded = ruled out.', 'হাইলাইট = এখন যেটি দেখা হচ্ছে। ফিকে = বাদ পড়েছে।')}</p>
    </div>
  )
}

/** How the gap grows with real numbers */
function Scale() {
  const t = useT()
  const opts: { n: number; en: string; bn: string }[] = [
    { n: 100, en: '100 books in a class library', bn: 'ক্লাস লাইব্রেরির ১০০ বই' },
    { n: 1_400_000, en: '14 lakh HSC examinees', bn: '১৪ লাখ HSC পরীক্ষার্থী' },
    { n: 120_000_000, en: '12 crore NID records', bn: '১২ কোটি NID রেকর্ড' }
  ]
  const [k, setK] = useState(1)
  const N = opts[k].n
  const bin = Math.ceil(Math.log2(N + 1))
  const fmt = (x: number) => t(x.toLocaleString('en-IN'), bd(x.toLocaleString('en-IN')))
  return (
    <div className="tool">
      <div className="tool-h">{t('Worst case, in steps', 'সবচেয়ে খারাপ ক্ষেত্রে, ধাপ সংখ্যা')}</div>
      <div className="pills">{opts.map((o, i) => <button key={i} aria-pressed={k === i} onClick={() => setK(i)}>{t(o.en, o.bn)}</button>)}</div>
      <div className="scores">
        <div><b>{fmt(N)}</b><span>{t('without an index (check every record)', 'ইনডেক্স ছাড়া (প্রতিটি রেকর্ড দেখা)')}</span></div>
        <div><b>{fmt(bin)}</b><span>{t('with a sorted index (halve each time)', 'সাজানো ইনডেক্সে (প্রতিবার অর্ধেক)')}</span></div>
      </div>
    </div>
  )
}

export default function SortIndex() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Sorting</b> rearranges the records of a table itself in ascending (A→Z, 0→9) or descending order of a field, like printing a merit list. <b>Indexing</b> leaves the table alone and builds a separate, small, ordered list of a field's values with a pointer to each record, just like the <b>index at the back of your ICT book</b>: find the word, read the page number, jump there.</p>}
         bn={<p className="lede"><b>সর্টিং</b> হলো কোনো ফিল্ডের মান অনুযায়ী টেবিলের রেকর্ডগুলোকেই ছোট থেকে বড় (A→Z, ০→৯, অ্যাসেন্ডিং) বা বড় থেকে ছোট (ডিসেন্ডিং) ক্রমে সাজানো, যেমন মেধাতালিকা ছাপানো। <b>ইনডেক্সিং</b> টেবিলে হাত দেয় না; আলাদা একটি ছোট, সাজানো তালিকা তৈরি করে, যেখানে প্রতিটি মানের পাশে রেকর্ডের পয়েন্টার থাকে, ঠিক তোমার <b>ICT বইয়ের শেষের নির্ঘণ্টের (ইনডেক্স)</b> মতো: শব্দ খোঁজো, পৃষ্ঠা নম্বর দেখো, সেখানে চলে যাও।</p>} />
      <SortVsIndex />

      <h2>{t('Why an index is fast', 'ইনডেক্স কেন দ্রুত')}</h2>
      <T en={<p>An index is kept in order, so the DBMS can open it in the middle and throw away half each time (binary search), the way you find a word in a dictionary.</p>}
         bn={<p>ইনডেক্স সবসময় সাজানো থাকে, তাই DBMS মাঝখানে খুলে প্রতিবার অর্ধেক বাদ দিতে পারে (বাইনারি সার্চ), যেভাবে তুমি অভিধানে শব্দ খোঁজো।</p>} />
      <Search />
      <Scale />

      <h2>{t('Sorting vs indexing', 'সর্টিং বনাম ইনডেক্সিং')}</h2>
      <div className="tscroll">
        <table className="t left">
          <thead><tr><th /><th>{t('Sorting', 'সর্টিং')}</th><th>{t('Indexing', 'ইনডেক্সিং')}</th></tr></thead>
          <tbody>
            {[
              ['Table', 'টেবিল', 'Records physically rearranged', 'রেকর্ড আসলেই পুনর্বিন্যস্ত হয়', 'Unchanged; a separate index file', 'অপরিবর্তিত; আলাদা ইনডেক্স ফাইল'],
              ['Orders at once', 'একসাথে কয়টি ক্রম', 'Only one', 'শুধু একটি', 'Many (one index per field)', 'অনেক (প্রতি ফিল্ডে একটি ইনডেক্স)'],
              ['Extra storage', 'বাড়তি জায়গা', 'None (or a full new copy)', 'লাগে না (বা পুরো নতুন কপি)', 'Needs space for the index', 'ইনডেক্সের জন্য জায়গা লাগে'],
              ['Adding a record', 'নতুন রেকর্ড যোগ', 'Slow: must find its place and shift rows', 'ধীর: জায়গা খুঁজে সারি সরাতে হয়', 'Fast: add at the end, update the index', 'দ্রুত: শেষে যোগ, ইনডেক্স হালনাগাদ'],
              ['Searching', 'খোঁজা', 'Fast only on the sorted field', 'শুধু সাজানো ফিল্ডে দ্রুত', 'Fast on every indexed field', 'প্রতিটি ইনডেক্স করা ফিল্ডে দ্রুত'],
              ['Original order', 'মূল ক্রম', 'Lost', 'হারিয়ে যায়', 'Kept', 'থেকে যায়']
            ].map((r, i) => <tr key={i}><th>{t(r[0], r[1])}</th><td>{t(r[2], r[3])}</td><td>{t(r[4], r[5])}</td></tr>)}
          </tbody>
        </table>
      </div>

      <h2>{t('Sorting or indexing?', 'সর্টিং নাকি ইনডেক্সিং?')}</h2>
      <SortGame bins={[['Sorting', 'সর্টিং'], ['Indexing', 'ইনডেক্সিং']]} items={[
        { t: ['The board prints a merit list from highest GPA down', 'বোর্ড সর্বোচ্চ GPA থেকে নিচে মেধাতালিকা ছাপায়'], bin: 0, why: ['The list itself is rearranged.', 'তালিকাটিই পুনর্বিন্যস্ত।'] },
        { t: ['The index pages at the back of a textbook', 'পাঠ্যবইয়ের শেষের নির্ঘণ্ট পাতা'], bin: 1, why: ['Word → page number pointer.', 'শব্দ → পৃষ্ঠা নম্বরের পয়েন্টার।'] },
        { t: ['Typing “Ra…” in phone contacts and Rahim appears instantly', 'ফোনের কন্টাক্টে “Ra…” লিখতেই রহিম চলে আসে'], bin: 1, why: ['Contacts are indexed by name.', 'কন্টাক্ট নাম দিয়ে ইনডেক্স করা।'] },
        { t: ['Arranging library shelves in order of call number', 'কল নম্বর ক্রমে লাইব্রেরির তাক সাজানো'], bin: 0, why: ['The books themselves are moved.', 'বইগুলোই সরানো হয়।'] },
        { t: ['The library catalogue: search by writer OR by title', 'লাইব্রেরি ক্যাটালগ: লেখক অথবা বইয়ের নাম দিয়ে খোঁজা'], bin: 1, why: ['Two orders at once need two indexes.', 'একসাথে দুই ক্রমের জন্য দুটি ইনডেক্স।'] },
        { t: ['Needs extra storage space', 'বাড়তি জায়গা লাগে'], bin: 1, why: ['The index is a separate file.', 'ইনডেক্স একটি আলাদা ফাইল।'] },
        { t: ['A new record must be squeezed into its place', 'নতুন রেকর্ড ঠিক জায়গায় ঢোকাতে হয়'], bin: 0, why: ['The table must stay in order.', 'টেবিলকে সাজানো থাকতে হয়।'] },
        { t: ['bKash finds your account by phone number in a second among crores', 'কোটি হিসাবের মধ্যে বিকাশ এক সেকেন্ডে মোবাইল নম্বর দিয়ে হিসাব খুঁজে পায়'], bin: 1, why: ['The phone number column is indexed.', 'মোবাইল নম্বর কলাম ইনডেক্স করা।'] }
      ]} />
    </>
  )
}
