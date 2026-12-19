import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, SortGame, type L2 } from '../ict/kit'
import { COLLEGES, MARKS, STUDENTS, SUBJECTS } from './data'
import './a.css'

type Kind = '11' | '1n' | 'mn'
type Set2 = { lt: L2; rt: L2; left: string[]; right: string[]; edges: [number, number][]; note: L2 }

const SUBN: Record<number, L2> = { 101: ['Bangla', 'বাংলা'], 107: ['English', 'ইংরেজি'], 275: ['ICT', 'ICT'], 174: ['Physics', 'পদার্থবিজ্ঞান'], 253: ['Accounting', 'হিসাববিজ্ঞান'] }

function sets(): Record<Kind, Set2> {
  const people = STUDENTS.slice(0, 4)
  const cols = COLLEGES.filter(c => [101, 102, 105].includes(c.college_id))
  const studs = STUDENTS.filter(s => cols.some(c => c.college_id === s.college_id))
  const mnS = STUDENTS.filter(s => [110101, 110103, 110104, 110106].includes(s.roll))
  return {
    '11': {
      lt: ['Citizen', 'নাগরিক'], rt: ['NID card', 'NID কার্ড'],
      left: people.map(p => p.name), right: ['NID 8241…', 'NID 1937…', 'NID 6502…', 'NID 4718…'],
      edges: people.map((_, i) => [i, i]),
      note: ['One citizen has exactly one NID, and one NID belongs to exactly one citizen.', 'একজন নাগরিকের ঠিক একটি NID, আর একটি NID ঠিক একজন নাগরিকের।']
    },
    '1n': {
      lt: ['College', 'কলেজ'], rt: ['Student', 'শিক্ষার্থী'],
      left: cols.map(c => c.name), right: studs.map(s => s.name),
      edges: studs.map((s, j) => [cols.findIndex(c => c.college_id === s.college_id), j]),
      note: ['One college has many students, but each student belongs to one college. The “many” side (students) holds the foreign key college_id.', 'একটি কলেজে অনেক শিক্ষার্থী, কিন্তু প্রতিটি শিক্ষার্থী একটিই কলেজের। “অনেক” দিকের টেবিল (students) ফরেন কি college_id রাখে।']
    },
    'mn': {
      lt: ['Student', 'শিক্ষার্থী'], rt: ['Subject', 'বিষয়'],
      left: mnS.map(s => s.name), right: SUBJECTS.map(s => SUBN[s.code][0]),
      edges: MARKS.filter(m => mnS.some(s => s.roll === m.roll)).map(m => [mnS.findIndex(s => s.roll === m.roll), SUBJECTS.findIndex(s => s.code === m.code)]),
      note: ['One student takes many subjects and one subject has many students. A relational database needs a third (junction) table, marks, with one row per pair: (roll, code, mark).', 'একজন শিক্ষার্থী অনেক বিষয় পড়ে, একটি বিষয়ও অনেকে পড়ে। রিলেশনাল ডেটাবেজে এর জন্য তৃতীয় একটি (জাংশন) টেবিল লাগে, marks, যেখানে প্রতি জোড়ার জন্য একটি সারি: (roll, code, mark)।']
    }
  }
}

function Viewer() {
  const t = useT()
  const [k, setK] = useState<Kind>('1n')
  const [sel, setSel] = useState<{ side: 0 | 1; i: number } | null>(null)
  const S = sets()[k]
  const gap = 38, H = Math.max(S.left.length, S.right.length) * gap + 40
  const y = (n: number, i: number) => 40 + i * gap + (Math.max(S.left.length, S.right.length) - n) * gap / 2
  const lit = (e: [number, number]) => sel && (sel.side === 0 ? e[0] === sel.i : e[1] === sel.i)
  const linked = sel ? S.edges.filter(lit).length : 0
  const rn = (i: number) => k === 'mn' ? t(S.right[i], SUBN[SUBJECTS[i].code][1]) : S.right[i]
  const name = sel ? (sel.side === 0 ? S.left[sel.i] : rn(sel.i)) : ''
  const node = (side: 0 | 1, label: string, i: number, n: number) => {
    const on = sel?.side === side && sel.i === i, x = side === 0 ? 20 : 300
    const hot = sel && !on && S.edges.some(e => lit(e) && e[side] === i)
    return (
      <g key={side + '-' + i} className={'rn' + (on ? ' on' : '') + (hot ? ' hot' : '')} role="button" tabIndex={0}
        onClick={() => setSel(on ? null : { side, i })} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(on ? null : { side, i }) } }}>
        <rect x={x} y={y(n, i) - 15} width="180" height="30" rx="8" />
        <text x={x + 90} y={y(n, i) + 5} textAnchor="middle">{label}</text>
      </g>
    )
  }
  return (
    <div className="tool">
      <div className="tool-h">{t('Relation viewer: tap any box', 'রিলেশন ভিউয়ার: যেকোনো বক্সে চাপ দাও')}</div>
      <div className="pills">
        {([['11', '1 : 1', 'এক-এক'], ['1n', '1 : N', 'এক-অনেক'], ['mn', 'M : N', 'অনেক-অনেক']] as const).map(([v, a, b]) => (
          <button key={v} aria-pressed={k === v} onClick={() => { setK(v); setSel(null) }}>{a} <small>{t(v === '11' ? 'one-to-one' : v === '1n' ? 'one-to-many' : 'many-to-many', b)}</small></button>
        ))}
      </div>
      <svg viewBox={`0 0 500 ${H}`} className="rel-svg">
        <text x="110" y="18" textAnchor="middle" className="rel-h">{t(S.lt[0], S.lt[1])}</text>
        <text x="390" y="18" textAnchor="middle" className="rel-h">{t(S.rt[0], S.rt[1])}</text>
        {S.edges.map((e, j) => <line key={j} x1="200" y1={y(S.left.length, e[0])} x2="300" y2={y(S.right.length, e[1])} className={'rl' + (lit(e) ? ' lit' : sel ? ' dim' : '')} />)}
        {S.left.map((l, i) => node(0, l, i, S.left.length))}
        {S.right.map((_, i) => node(1, rn(i), i, S.right.length))}
      </svg>
      <p className="verdict yes" aria-live="polite">{sel ? t(`${name} is linked to ${linked}.`, `${name} যুক্ত আছে ${bd(linked)} টির সাথে।`) + ' ' : ''}{t(S.note[0], S.note[1])}</p>
    </div>
  )
}

/** Small E-R diagram: STUDENT —studies in— COLLEGE */
function ER() {
  const t = useT()
  const att = (x: number, y: number, label: string, key = false) => (
    <g key={label}><ellipse cx={x} cy={y} rx="46" ry="18" className="er-a" /><text x={x} y={y + 5} textAnchor="middle" className={key ? 'er-k' : ''}>{label}</text></g>
  )
  return (
    <div className="tool">
      <div className="tool-h">{t('E-R diagram', 'ই-আর ডায়াগ্রাম')}</div>
      <svg viewBox="0 0 520 210" className="er-svg">
        <line x1="70" y1="50" x2="100" y2="110" /><line x1="150" y1="40" x2="110" y2="110" /><line x1="60" y1="175" x2="100" y2="130" />
        <line x1="450" y1="50" x2="420" y2="110" /><line x1="380" y1="40" x2="410" y2="110" /><line x1="460" y1="175" x2="420" y2="130" />
        <line x1="160" y1="120" x2="215" y2="120" /><line x1="305" y1="120" x2="360" y2="120" />
        {att(70, 40, 'roll', true)}{att(160, 30, 'name')}{att(60, 180, 'gpa')}
        {att(450, 40, 'college_id', true)}{att(370, 30, 'name')}{att(460, 180, 'district')}
        <rect x="60" y="100" width="100" height="40" className="er-e" /><text x="110" y="125" textAnchor="middle" className="er-t">STUDENT</text>
        <polygon points="260,92 305,120 260,148 215,120" className="er-r" /><text x="260" y="124" textAnchor="middle" className="er-s">{t('studies in', 'পড়ে')}</text>
        <rect x="360" y="100" width="110" height="40" className="er-e" /><text x="415" y="125" textAnchor="middle" className="er-t">COLLEGE</text>
        <text x="185" y="112" textAnchor="middle" className="er-c">N</text><text x="333" y="112" textAnchor="middle" className="er-c">1</text>
      </svg>
      <div className="chips er-key">
        <div className="chip"><b>▭</b><small>{t('Entity (a table)', 'এনটিটি (একটি টেবিল)')}</small></div>
        <div className="chip"><b>◯</b><small>{t('Attribute (a field)', 'অ্যাট্রিবিউট (একটি ফিল্ড)')}</small></div>
        <div className="chip"><b><u>roll</u></b><small>{t('Underlined = primary key', 'নিচে দাগ = প্রাইমারি কি')}</small></div>
        <div className="chip"><b>◇</b><small>{t('Relationship', 'রিলেশনশিপ')}</small></div>
        <div className="chip"><b>1 / N</b><small>{t('Cardinality', 'কার্ডিনালিটি')}</small></div>
      </div>
    </div>
  )
}

export default function Relations() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">A <b>relation</b> (relationship) shows how records in one table are connected to records in another. Keys make the connection: the foreign key on one side points to the primary key on the other. There are three kinds: <b>one-to-one (1:1)</b>, <b>one-to-many (1:N)</b> and <b>many-to-many (M:N)</b>.</p>}
         bn={<p className="lede">এক টেবিলের রেকর্ড অন্য টেবিলের রেকর্ডের সাথে কীভাবে যুক্ত, তা দেখায় <b>রিলেশন</b>। সংযোগ তৈরি করে কি: এক দিকের ফরেন কি অন্য দিকের প্রাইমারি কি নির্দেশ করে। রিলেশন তিন ধরনের: <b>এক-এক (1:1)</b>, <b>এক-অনেক (1:N)</b> এবং <b>অনেক-অনেক (M:N)</b>।</p>} />
      <Viewer />

      <h2>{t('Which relation?', 'কোন রিলেশন?')}</h2>
      <SortGame bins={[['1 : 1', '১ : ১'], ['1 : N', '১ : N'], ['M : N', 'M : N']]} items={[
        { t: ['Person and passport', 'ব্যক্তি ও পাসপোর্ট'], bin: 0, why: ['One valid passport per person.', 'একজনের একটি বৈধ পাসপোর্ট।'] },
        { t: ['A bKash account and its transactions', 'একটি বিকাশ হিসাব ও তার লেনদেন'], bin: 1, why: ['Each transaction belongs to one account.', 'প্রতিটি লেনদেন একটি হিসাবের।'] },
        { t: ['Doctors and patients in a hospital', 'হাসপাতালের ডাক্তার ও রোগী'], bin: 2, why: ['A doctor sees many patients; a patient may see several doctors.', 'একজন ডাক্তার অনেক রোগী দেখেন; একজন রোগী কয়েকজন ডাক্তার দেখাতে পারেন।'] },
        { t: ['A train and its seats', 'একটি ট্রেন ও তার আসন'], bin: 1, why: ['Every seat is on one train.', 'প্রতিটি আসন একটি ট্রেনের।'] },
        { t: ['Daraz customers and products', 'দারাজের ক্রেতা ও পণ্য'], bin: 2, why: ['Junction table: orders.', 'জাংশন টেবিল: orders।'] },
        { t: ['A country and its capital', 'একটি দেশ ও তার রাজধানী'], bin: 0, why: ['Bangladesh ↔ Dhaka.', 'বাংলাদেশ ↔ ঢাকা।'] },
        { t: ['A district and its upazilas', 'একটি জেলা ও তার উপজেলা'], bin: 1, why: ['Each upazila is in one district.', 'প্রতিটি উপজেলা একটি জেলায়।'] },
        { t: ['Library members and books borrowed', 'লাইব্রেরির সদস্য ও ধার নেওয়া বই'], bin: 2, why: ['Over time a member borrows many books and a book goes to many members.', 'সময়ের সাথে একজন সদস্য অনেক বই নেয়, একটি বইও অনেকে নেয়।'] }
      ]} />

      <h2>{t('Drawing relations: the E-R diagram', 'রিলেশন আঁকা: ই-আর ডায়াগ্রাম')}</h2>
      <T en={<p>Before building tables, designers sketch an <b>Entity-Relationship (E-R) diagram</b>. Read the one below as: “many students (N) study in one college (1)”.</p>}
         bn={<p>টেবিল তৈরির আগে ডিজাইনাররা একটি <b>এনটিটি-রিলেশনশিপ (ই-আর) ডায়াগ্রাম</b> আঁকেন। নিচেরটি পড়ো এভাবে: “অনেক শিক্ষার্থী (N) একটি কলেজে (1) পড়ে”।</p>} />
      <ER />
      <div className="tip">{t('Why split data into related tables at all? If the college name were typed into all 12 student records, renaming the college would mean 12 edits, and one typo would give two “different” colleges. Storing it once and linking it avoids this repetition (redundancy) and inconsistency.', 'ডেটা কেন সম্পর্কিত টেবিলে ভাগ করা হয়? কলেজের নাম যদি ১২ জন শিক্ষার্থীর রেকর্ডে আলাদা করে লেখা হতো, তবে নাম বদলাতে ১২ বার সম্পাদনা লাগত, আর একটি বানান ভুলেই দুটি “আলাদা” কলেজ হয়ে যেত। একবার রেখে লিংক করলে এই পুনরাবৃত্তি (রিডানডেন্সি) ও অসামঞ্জস্য এড়ানো যায়।')}</div>
    </>
  )
}
