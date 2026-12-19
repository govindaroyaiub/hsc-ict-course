import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, SortGame } from '../ict/kit'
import { outHas, PyLab } from './PyLab'
import './e.css'

const STATIONS = ['Uttara North', 'Uttara Center', 'Uttara South', 'Pallabi', 'Mirpur 11', 'Mirpur 10', 'Kazipara', 'Shewrapara']

/** Boxes with positive and negative indexes; pick an index or a slice */
function ListLab() {
  const t = useT()
  const n = STATIONS.length
  const [mode, setMode] = useState<'index' | 'slice'>('index')
  const [i, setI] = useState(0)
  const [a, setA] = useState(2)
  const [b, setB] = useState(5)
  const on = (k: number) => mode === 'index' ? k === i : k >= a && k < b
  const res = STATIONS.slice(a, b)
  return (
    <div className="tool">
      <div className="tool-h">{t('List lab: Dhaka Metro Rail (MRT Line-6) stations', 'লিস্ট ল্যাব: ঢাকা মেট্রোরেল (MRT লাইন-৬) এর স্টেশন')}</div>
      <div className="pills">
        <button aria-pressed={mode === 'index'} onClick={() => setMode('index')}>{t('Index', 'ইনডেক্স')}</button>
        <button aria-pressed={mode === 'slice'} onClick={() => setMode('slice')}>{t('Slice', 'স্লাইস')}</button>
      </div>
      <div className="el-row">
        {STATIONS.map((s, k) => (
          <button key={k} className={'el-cell' + (on(k) ? ' on' : '')} onClick={() => { setMode('index'); setI(k) }} style={{ cursor: 'pointer', font: 'inherit' }}>
            <small>{k}</small><b>{s}</b><small>{k - n}</small>
          </button>
        ))}
      </div>
      {mode === 'index'
        ? <>
          <div className="el-code">stations[{i}] <span className="r">→ "{STATIONS[i]}"</span></div>
          <div className="el-code">stations[{i - n}] <span className="r">→ "{STATIONS[i]}"</span></div>
          <p className="note">{t('Tap a station. Counting starts at 0 from the left; negative indexes count from the right (−1 is the last).', 'একটি স্টেশনে চাপ দাও। বাম থেকে গণনা শুরু হয় ০ দিয়ে; ঋণাত্মক ইনডেক্স ডান দিক থেকে গোনে (−১ হলো শেষেরটি)।')}</p>
        </>
        : <>
          <div className="el-ctl">
            <label>start = {t(String(a), bd(a))}<input type="range" min={0} max={n} value={a} onChange={e => setA(+e.target.value)} /></label>
            <label>stop = {t(String(b), bd(b))}<input type="range" min={0} max={n} value={b} onChange={e => setB(+e.target.value)} /></label>
          </div>
          <div className="el-code">stations[{a}:{b}] <span className="r">→ [{res.map(s => `"${s}"`).join(', ')}]</span></div>
          <p className="note">{t(`A slice takes items from start up to, but not including, stop. Here ${res.length} station(s): a ride from ${STATIONS[a] ?? '…'} that gets off before ${STATIONS[b] ?? 'the end'}.`, `স্লাইস start থেকে stop এর আগ পর্যন্ত উপাদান নেয় (stop বাদ)। এখানে ${bd(res.length)}টি স্টেশন।`)}</p>
        </>}
    </div>
  )
}

const DIV: Record<string, string> = {
  Dhaka: 'Dhaka', Gazipur: 'Dhaka', Chattogram: 'Chattogram', "Cox's Bazar": 'Chattogram', Sylhet: 'Sylhet', Bogura: 'Rajshahi',
  Rajshahi: 'Rajshahi', Khulna: 'Khulna', Barishal: 'Barishal', Rangpur: 'Rangpur', Mymensingh: 'Mymensingh'
}

/** A dictionary as a lookup: district → division */
function DictLab() {
  const t = useT()
  const [k, setK] = useState('Sylhet')
  const has = k in DIV
  return (
    <div className="tool">
      <div className="tool-h">{t('Dictionary lab: which division is the district in?', 'ডিকশনারি ল্যাব: জেলাটি কোন বিভাগে?')}</div>
      <div className="ek-grid">
        {[...Object.keys(DIV), 'Kolkata'].map(d => <button key={d} aria-pressed={k === d} className={d in DIV ? '' : 'miss'} onClick={() => setK(d)}>{d}</button>)}
      </div>
      <div className="el-code">division["{k}"] {has ? <span className="r">→ "{DIV[k]}"</span> : <span className="x">→ KeyError: '{k}'</span>}</div>
      <div className="el-code">division.get("{k}", "not found") <span className="r">→ "{has ? DIV[k] : 'not found'}"</span></div>
      <p className="note">{t('Python jumps straight to the key: no need to search the whole list. Kolkata is not a key, so [ ] crashes while get() returns the default.', 'পাইথন সরাসরি কি এর কাছে যায়: পুরো লিস্ট খুঁজতে হয় না। Kolkata কোনো কি নয়, তাই [ ] এ এরর হয়, কিন্তু get() ডিফল্ট মান ফেরত দেয়।')}</p>
    </div>
  )
}

export default function Data() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">A <b>data structure</b> is an organised arrangement of information so that a program can find and change it easily. Python has four built-in ones: <b>list</b>, <b>tuple</b>, <b>dictionary</b> and <b>set</b>. A <b>string</b> also behaves like a sequence of letters.</p>}
         bn={<p className="lede"><b>ডেটা স্ট্রাকচার</b> হলো তথ্যের সুশৃঙ্খল বিন্যাস, যাতে প্রোগ্রাম সহজে তা খুঁজে পায় ও বদলাতে পারে। পাইথনে চারটি অন্তর্নির্মিত ডেটা স্ট্রাকচার আছে: <b>লিস্ট</b>, <b>টাপল</b>, <b>ডিকশনারি</b> ও <b>সেট</b>। <b>স্ট্রিং</b>ও অক্ষরের একটি ক্রমের মতো আচরণ করে।</p>} />

      <h2>{t('List: an ordered, changeable collection', 'লিস্ট: ক্রমানুসারী, পরিবর্তনযোগ্য সংগ্রহ')}</h2>
      <T en={<p>Square brackets: <code>stations = ["Uttara North", "Uttara Center", …]</code>. Each item has an <b>index</b> starting at 0.</p>}
         bn={<p>তৃতীয় বন্ধনী দিয়ে লেখা হয়: <code>stations = ["Uttara North", "Uttara Center", …]</code>। প্রতিটি উপাদানের একটি <b>ইনডেক্স</b> থাকে, যা ০ থেকে শুরু।</p>} />
      <ListLab />
      <table className="t left">
        <thead><tr><th>{t('Code', 'কোড')}</th><th>{t('What it does', 'কী করে')}</th></tr></thead>
        <tbody>
          <tr><td className="m">len(marks)</td><td>{t('number of items', 'উপাদানের সংখ্যা')}</td></tr>
          <tr><td className="m">sum(marks), max(marks), min(marks)</td><td>{t('total, highest, lowest', 'যোগফল, সর্বোচ্চ, সর্বনিম্ন')}</td></tr>
          <tr><td className="m">marks.append(77)</td><td>{t('add at the end', 'শেষে যোগ')}</td></tr>
          <tr><td className="m">marks.insert(0, 95)</td><td>{t('add at a position', 'নির্দিষ্ট স্থানে যোগ')}</td></tr>
          <tr><td className="m">marks.remove(41)</td><td>{t('remove the first 41', 'প্রথম ৪১ টি মুছে ফেলে')}</td></tr>
          <tr><td className="m">marks.sort() / marks.sort(reverse=True)</td><td>{t('sort low→high / high→low', 'ছোট→বড় / বড়→ছোট সাজায়')}</td></tr>
        </tbody>
      </table>
      <PyLab id="e-list" height={170} starter={'# ICT marks of a group of 6 students\nmarks = [78, 92, 65, 41, 88, 73]\n\nprint("Students:", len(marks))\nprint("Highest:", max(marks))\n'} tasks={[
        outHas('Print the total with sum(marks).', 'sum(marks) দিয়ে মোট নম্বর প্রিন্ট করো।', ['437'], ['sum(']),
        outHas('Print the average (sum ÷ len).', 'গড় প্রিন্ট করো (sum ÷ len)।', ['72.83'], ['len(']),
        outHas('A late student scored 84: append it, then print the list.', 'দেরিতে আসা একজন ৮৪ পেয়েছে: append করো, তারপর লিস্ট প্রিন্ট করো।', ['84]'], ['append(84)']),
        outHas('Sort high to low and print the top three with a slice [0:3].', 'বড় থেকে ছোট সাজাও এবং স্লাইস [0:3] দিয়ে সেরা তিনটি প্রিন্ট করো।', ['[92, 88, 84]'], ['reverse=True'])
      ]} />

      <h2>{t('Tuple: a list that cannot change', 'টাপল: যে লিস্ট বদলানো যায় না')}</h2>
      <T en={<p>Round brackets: <code>bd_flag = ("green", "red")</code>. A tuple is <b>immutable</b>: once made, its items cannot be changed, added or removed. Use it for things that must stay fixed, like the GPS location of Shaheed Minar or the days of the week. It is also a little faster and safer than a list.</p>}
         bn={<p>প্রথম বন্ধনী দিয়ে লেখা হয়: <code>bd_flag = ("green", "red")</code>। টাপল <b>অপরিবর্তনীয় (immutable)</b>: একবার তৈরি হলে এর উপাদান বদলানো, যোগ বা মোছা যায় না। যা স্থির থাকা দরকার, যেমন শহীদ মিনারের GPS অবস্থান বা সপ্তাহের দিন, সেগুলোর জন্য টাপল ব্যবহার হয়। এটি লিস্টের চেয়ে কিছুটা দ্রুত ও নিরাপদ।</p>} />
      <PyLab id="e-tuple" height={150} starter={'shaheed_minar = (23.7270, 90.3967)   # (latitude, longitude)\nprint("Latitude:", shaheed_minar[0])\nprint("Longitude:", shaheed_minar[1])\n'} tasks={[
        { en: 'Try to change it: add the line shaheed_minar[0] = 24 and run. Read the TypeError.', bn: 'বদলানোর চেষ্টা করো: shaheed_minar[0] = 24 লাইনটি যোগ করে চালাও। TypeError টি পড়ো।', ok: r => !!r.error?.includes('TypeError') }
      ]} />

      <h2>{t('String: text as a sequence of letters', 'স্ট্রিং: অক্ষরের ক্রম হিসেবে টেক্সট')}</h2>
      <T en={<p>Indexing and slicing work on strings too: <code>name[0]</code> is the first letter. Strings are immutable like tuples, but methods return new strings: <code>upper()</code>, <code>lower()</code>, <code>split()</code>, <code>replace()</code>, <code>find()</code>. An <b>f-string</b> puts values inside text: <code>f"{'{name}'} scored {'{runs}'}"</code>.</p>}
         bn={<p>স্ট্রিংয়েও ইনডেক্স ও স্লাইস চলে: <code>name[0]</code> হলো প্রথম অক্ষর। টাপলের মতো স্ট্রিংও অপরিবর্তনীয়, তবে মেথডগুলো নতুন স্ট্রিং দেয়: <code>upper()</code>, <code>lower()</code>, <code>split()</code>, <code>replace()</code>, <code>find()</code>। <b>f-string</b> দিয়ে টেক্সটের ভেতরে মান বসানো যায়: <code>f"{'{name}'} scored {'{runs}'}"</code>।</p>} />
      <PyLab id="e-str" height={190} starter={'player = "Tamim Iqbal"\nruns = 154\n\nprint(player[0:5])          # first name\nprint(player.find("Iqbal"))  # where Iqbal starts\nprint(f"{player} scored {runs} runs")\n'} tasks={[
        outHas('Print the name in capital letters with upper().', 'upper() দিয়ে নামটি বড় হাতের অক্ষরে প্রিন্ট করো।', ['TAMIM IQBAL']),
        outHas('Use split() to break the name into a list of words and print it.', 'split() দিয়ে নামটিকে শব্দের লিস্টে ভাগ করে প্রিন্ট করো।', ["['Tamim', 'Iqbal']"]),
        outHas('Use replace() to print "Shakib Al Hasan scored 154 runs" (change only the player).', 'replace() দিয়ে প্রিন্ট করো "Shakib Al Hasan scored 154 runs" (শুধু খেলোয়াড় বদলাও)।', ['Shakib Al Hasan scored 154 runs'], ['replace('])
      ]} />

      <h2>{t('Dictionary: key → value', 'ডিকশনারি: কি → মান')}</h2>
      <T en={<p>Curly brackets with <code>key: value</code> pairs, like a phone's contact list: you look up a <b>name</b> (key) and get a <b>number</b> (value). Keys must be unique.</p>}
         bn={<p>দ্বিতীয় বন্ধনীর ভেতরে <code>কি: মান</code> জোড়া, ঠিক ফোনের কন্টাক্ট লিস্টের মতো: <b>নাম</b> (কি) দিয়ে খুঁজলে <b>নম্বর</b> (মান) পাওয়া যায়। কি অবশ্যই অনন্য হতে হবে।</p>} />
      <DictLab />
      <PyLab id="e-dict" height={210} starter={'contacts = {\n    "Ammu": "01711-000001",\n    "Abbu": "01811-000002",\n    "Rafi": "01911-000003",\n}\n\nprint(contacts["Ammu"])\nprint(contacts.get("Nani", "not saved"))\n\nfor name, phone in contacts.items():\n    print(name, "->", phone)\n'} tasks={[
        outHas('Save a new contact: contacts["Nani"] = "01511-000004", so the get() line finds it.', 'নতুন কন্টাক্ট সেভ করো: contacts["Nani"] = "01511-000004", যাতে get() লাইনটি তাকে খুঁজে পায়।', ['Nani -> 01511-000004']),
        outHas("Rafi changed his number: update it to 01611-000009.", 'রাফি নম্বর বদলেছে: 01611-000009 করে দাও।', ['Rafi -> 01611-000009']),
        outHas('Print how many contacts are saved with len().', 'len() দিয়ে কয়টি কন্টাক্ট সেভ আছে তা প্রিন্ট করো।', [], ['len(contacts)'])
      ]} />

      <h2>{t('Set: only unique values', 'সেট: শুধু অনন্য মান')}</h2>
      <T en={<p>A <b>set</b> keeps each value once and has no order or index. Great for “which different blood groups are in our class?” Set maths: <code>a | b</code> union, <code>a &amp; b</code> intersection, <code>a - b</code> difference.</p>}
         bn={<p><b>সেট</b> প্রতিটি মান একবারই রাখে; এর কোনো ক্রম বা ইনডেক্স নেই। “আমাদের ক্লাসে কোন কোন ভিন্ন রক্তের গ্রুপ আছে?” এমন প্রশ্নের জন্য দারুণ। সেটের গণিত: <code>a | b</code> ইউনিয়ন, <code>a &amp; b</code> ইন্টারসেকশন, <code>a - b</code> পার্থক্য।</p>} />
      <PyLab id="e-set" height={190} starter={'blood = ["B+", "O+", "A+", "B+", "O+", "AB+", "O-", "B+"]\ngroups = set(blood)\nprint(groups)\n\ncricket = {"Rafi", "Mim", "Arif", "Sadia"}\ndebate = {"Mim", "Tanvir", "Sadia"}\n'} tasks={[
        outHas('Print how many different blood groups the class has.', 'ক্লাসে কয়টি ভিন্ন রক্তের গ্রুপ আছে প্রিন্ট করো।', ['5'], ['len(']),
        { en: 'Print who is in both the cricket and the debate club (intersection).', bn: 'কারা ক্রিকেট ও বিতর্ক দুই ক্লাবেই আছে প্রিন্ট করো (ইন্টারসেকশন)।', ok: r => !r.error && /\{'(Mim|Sadia)', '(Mim|Sadia)'\}/.test(r.prog) }
      ]} />

      <h2>{t('Which one should I use?', 'কোনটি ব্যবহার করব?')}</h2>
      <table className="t left">
        <thead><tr><th /><th>{t('Ordered', 'ক্রম')}</th><th>{t('Changeable', 'পরিবর্তনযোগ্য')}</th><th>{t('Duplicates', 'পুনরাবৃত্তি')}</th><th>{t('Lookup by', 'খোঁজা যায়')}</th></tr></thead>
        <tbody>
          <tr><th className="m">list [ ]</th><td>✓</td><td>✓</td><td>✓</td><td>{t('index', 'ইনডেক্স')}</td></tr>
          <tr><th className="m">tuple ( )</th><td>✓</td><td>✗</td><td>✓</td><td>{t('index', 'ইনডেক্স')}</td></tr>
          <tr><th className="m">dict {'{ }'}</th><td>✓</td><td>✓</td><td>{t('keys ✗', 'কি ✗')}</td><td>{t('key', 'কি')}</td></tr>
          <tr><th className="m">set {'{ }'}</th><td>✗</td><td>✓</td><td>✗</td><td>{t('membership (in)', 'সদস্যপদ (in)')}</td></tr>
        </tbody>
      </table>
      <SortGame bins={[['List', 'লিস্ট'], ['Tuple', 'টাপল'], ['Dictionary', 'ডিকশনারি'], ['Set', 'সেট']]} items={[
        { t: ['Runs scored by Shakib, ball by ball (new balls keep coming)', 'শাকিবের বল বাই বল রান (নতুন বল আসতেই থাকে)'], bin: 0, why: ['Ordered and growing.', 'ক্রমানুসারে ও বাড়তে থাকে।'] },
        { t: ['The 7 days of the week', 'সপ্তাহের ৭ দিন'], bin: 1, why: ['Fixed, never changes.', 'স্থির, কখনো বদলায় না।'] },
        { t: ['Roll number → student name', 'রোল নম্বর → শিক্ষার্থীর নাম'], bin: 2, why: ['Look up by a unique key.', 'অনন্য কি দিয়ে খোঁজা।'] },
        { t: ['Which districts did our class visit (no repeats)?', 'আমাদের ক্লাস কোন কোন জেলায় ঘুরেছে (পুনরাবৃত্তি ছাড়া)?'], bin: 3, why: ['Unique values only.', 'শুধু অনন্য মান।'] },
        { t: ['Product name → price in a shop', 'দোকানে পণ্যের নাম → দাম'], bin: 2, why: ['Key → value.', 'কি → মান।'] },
        { t: ['A queue of patients at a hospital counter', 'হাসপাতালের কাউন্টারে রোগীদের সারি'], bin: 0, why: ['Order matters; people join and leave.', 'ক্রম গুরুত্বপূর্ণ; মানুষ যোগ হয় ও চলে যায়।'] },
        { t: ['A GPS point (latitude, longitude)', 'একটি GPS বিন্দু (অক্ষাংশ, দ্রাঘিমাংশ)'], bin: 1, why: ['Two values that belong together and stay fixed.', 'দুটি মান একসাথে থাকে এবং স্থির।'] },
        { t: ['Mobile numbers that already voted in a class poll', 'ক্লাস পোলে যেসব মোবাইল নম্বর ইতিমধ্যে ভোট দিয়েছে'], bin: 3, why: ['Fast “is it already in?” check.', 'দ্রুত “আগেই আছে কি?” যাচাই।'] }
      ]} />
    </>
  )
}
