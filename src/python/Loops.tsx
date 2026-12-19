import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, SortGame } from '../ict/kit'
import { outHas, outIs, PyLab } from './PyLab'
import './d.css'

function Num({ label, v, set, min, max }: { label: string; v: number; set: (n: number) => void; min: number; max: number }) {
  return (
    <span className="d-num"><span>{label}</span>
      <button aria-label={label + ' −'} onClick={() => set(Math.max(min, v - 1))}>−</button><b>{v}</b>
      <button aria-label={label + ' +'} onClick={() => set(Math.min(max, v + 1))}>+</button></span>
  )
}

/** range(start, stop, step) explorer */
function RangeLab() {
  const t = useT()
  const [a, setA] = useState(1)
  const [b, setB] = useState(11)
  const [s, setS] = useState(1)
  const seq: number[] = []
  if (s !== 0) for (let i = a; s > 0 ? i < b : i > b; i += s) { seq.push(i); if (seq.length > 40) break }
  const sum = seq.reduce((x, y) => x + y, 0)
  return (
    <div className="tool">
      <div className="tool-h">{t('range() explorer: which numbers does the loop visit?', 'range() এক্সপ্লোরার: লুপ কোন কোন সংখ্যায় যায়?')}</div>
      <div className="d-ctl">
        <Num label="start" v={a} set={setA} min={-10} max={30} />
        <Num label="stop" v={b} set={setB} min={-10} max={30} />
        <Num label="step" v={s} set={n => setS(n === 0 ? (s > 0 ? -1 : 1) : n)} min={-5} max={5} />
      </div>
      <div className="d-code">for i in range({a}, {b}, {s}):</div>
      <div className="d-seq">{seq.length ? seq.map((n, k) => <span key={k}>{n}</span>) : <em className="note">{t('Empty: the loop body never runs.', 'খালি: লুপের ভেতরের অংশ একবারও চলে না।')}</em>}</div>
      <p className="math">{t(`Runs ${seq.length} times · sum of i = ${sum}`, `${bd(seq.length)} বার চলে · i এর যোগফল = ${bd(sum)}`)}</p>
      <p className="note">{t('stop itself is never included. With a negative step the loop counts down, so stop must be smaller than start.', 'stop নিজে কখনো অন্তর্ভুক্ত হয় না। step ঋণাত্মক হলে লুপ উল্টো গোনে, তখন stop কে start এর চেয়ে ছোট হতে হবে।')}</p>
      <div className="pills">
        <button onClick={() => { setA(1); setB(11); setS(1) }}>1…10</button>
        <button onClick={() => { setA(2); setB(21); setS(2) }}>{t('even up to 20', '২০ পর্যন্ত জোড়')}</button>
        <button onClick={() => { setA(10); setB(0); setS(-1) }}>{t('countdown 10…1', 'উল্টো গণনা ১০…১')}</button>
      </div>
    </div>
  )
}

const PEOPLE = ['👩', '👨‍🦱', '👵', '🧑‍🎓', '👨']

/** while loop as a ticket counter queue */
function Queue() {
  const t = useT()
  const [q, setQ] = useState(PEOPLE)
  const [served, setServed] = useState(0)
  const going = q.length > 0
  return (
    <div className="tool">
      <div className="tool-h">{t('while loop: the railway ticket counter', 'while লুপ: রেলস্টেশনের টিকিট কাউন্টার')}</div>
      <pre className="code">{'while len(queue) > 0:\n    serve(queue.pop(0))\n    served += 1\nprint("Counter closed")'}</pre>
      <div className="d-queue" aria-label={t('queue', 'লাইন')}>{q.map((p, k) => <span key={k}>{p}</span>)}{!going && <span>🚪</span>}</div>
      <p className="math">len(queue) &gt; 0 → <b>{going ? 'True' : 'False'}</b> · served = {served}</p>
      <div className="d-ctl">
        <button className="btn" onClick={() => { if (going) { setQ(q.slice(1)); setServed(served + 1) } }} disabled={!going}>{t('Run one pass of the loop', 'লুপ একবার চালাও')}</button>
        <button className="btn ghost small" onClick={() => setQ([...q, PEOPLE[(served + q.length) % PEOPLE.length]])}>{t('Someone joins the queue', 'একজন লাইনে দাঁড়াল')}</button>
        <button className="btn ghost small" onClick={() => { setQ(PEOPLE); setServed(0) }}>{t('Reset', 'রিসেট')}</button>
      </div>
      <p className="note">{going ? t('Nobody knows in advance how many passes this needs: people may keep joining. That is the job for while.', 'আগে থেকে কেউ জানে না কতবার চলবে: মানুষ যোগ হতেই পারে। এই কাজটিই while এর।') : t('The condition is False, so the loop ends and the next line runs: “Counter closed”.', 'শর্ত মিথ্যা, তাই লুপ শেষ এবং পরের লাইন চলে: “Counter closed”।')}</p>
    </div>
  )
}

export default function Loops() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">A <b>loop</b> repeats a block of code. Without one, printing the 7 times table needs ten almost identical <code>print</code> lines; checking 14 lakh HSC scripts would need 14 lakh lines. With a loop it is two lines. Python has two loops: <code>for</code> (when you know how many times, or go through a sequence) and <code>while</code> (repeat as long as a condition is true).</p>}
         bn={<p className="lede"><b>লুপ</b> কোডের একটি অংশ বারবার চালায়। লুপ ছাড়া ৭ এর নামতা লিখতে প্রায় একই রকম দশটি <code>print</code> লাইন লাগে; ১৪ লাখ HSC খাতার হিসাব করতে লাগত ১৪ লাখ লাইন। লুপ দিয়ে দুই লাইনেই হয়। পাইথনে দুটি লুপ: <code>for</code> (কতবার চলবে জানা থাকলে বা কোনো ক্রমের প্রতিটি উপাদানের জন্য) এবং <code>while</code> (শর্ত যতক্ষণ সত্য ততক্ষণ)।</p>} />

      <h2>{t('for and range()', 'for ও range()')}</h2>
      <RangeLab />
      <h3>{t('The multiplication table', 'নামতা')}</h3>
      <PyLab id="lp-table" height={130} stdin={'7'} starter={'n = int(input("Table of: "))\nfor i in range(1, 4):\n    print(n, "x", i, "=", n * i)\n'} tasks={[
        { en: 'Print the full table, 7 x 1 up to 7 x 10 (and no further).', bn: 'পুরো নামতা প্রিন্ট করো, 7 x 1 থেকে 7 x 10 পর্যন্ত (আর বেশি নয়)।', ok: r => !r.error && r.out.startsWith('Table of: 7') && r.prog.includes('7 x 10 = 70') && !r.prog.includes('7 x 11') },
        { en: 'Now the table of 13.', bn: 'এবার ১৩ এর নামতা।', ok: r => !r.error && r.prog.includes('13 x 10 = 130') && !r.prog.includes('13 x 11') }
      ]} />

      <h2>{t('Loop patterns: total, count, highest', 'লুপের প্যাটার্ন: যোগফল, গণনা, সর্বোচ্চ')}</h2>
      <T en={<p>Most loops that process data follow one of a few patterns. Start a variable <em>before</em> the loop, update it <em>inside</em>, use it <em>after</em>: <b>total</b> starts at 0 and adds; a <b>counter</b> starts at 0 and adds 1 when a condition holds; the <b>highest</b> starts at the smallest possible value and is replaced when something bigger comes. Here: ICT marks of 5 students.</p>}
         bn={<p>ডেটা নিয়ে কাজ করা বেশিরভাগ লুপ কয়েকটি প্যাটার্নের একটি মানে। লুপের <em>আগে</em> একটি ভেরিয়েবল শুরু করো, <em>ভেতরে</em> বদলাও, <em>পরে</em> ব্যবহার করো: <b>যোগফল</b> ০ থেকে শুরু হয়ে যোগ হয়; <b>গণক</b> ০ থেকে শুরু হয়ে শর্ত মিললে ১ বাড়ে; <b>সর্বোচ্চ</b> সম্ভাব্য সবচেয়ে ছোট মান থেকে শুরু হয়ে বড় কিছু পেলে বদলায়। এখানে: ৫ জন শিক্ষার্থীর ICT নম্বর।</p>} />
      <PyLab id="lp-sum" height={220} stdin={'5\n78\n92\n45\n30\n88'} starter={'n = int(input("Students: "))\ntotal = 0\n\nfor i in range(n):\n    mark = int(input("Mark: "))\n    total += mark\n\nprint("Total:", total)\n'} tasks={[
        outHas('Also print the average: Average: 66.6', 'গড়ও প্রিন্ট করো: Average: 66.6', ['Average: 66.6']),
        outHas('Count the passes (33 or more): Passed: 4', 'পাসের সংখ্যা গোনো (৩৩ বা বেশি): Passed: 4', ['Passed: 4']),
        outHas('Find the highest mark: Highest: 92', 'সর্বোচ্চ নম্বর বের করো: Highest: 92', ['Highest: 92'])
      ]} />

      <h2>{t('while: repeat until done', 'while: কাজ শেষ না হওয়া পর্যন্ত')}</h2>
      <Queue />
      <T en={<p>Savings in a bank: 10,000 Tk at 8% interest a year. How many years until it doubles? We cannot know the count in advance, so we use <code>while</code>. Make sure something inside the loop moves the condition towards False, or the loop never ends (an <b>infinite loop</b>; the lab stops it after 5 seconds).</p>}
         bn={<p>ব্যাংকে সঞ্চয়: বছরে ৮% সুদে ১০,০০০ টাকা। কত বছরে দ্বিগুণ হবে? কতবার লাগবে আগে জানা নেই, তাই <code>while</code>। লুপের ভেতরে এমন কিছু থাকতে হবে যা শর্তকে মিথ্যার দিকে নেয়, নইলে লুপ কখনো থামবে না (<b>অসীম লুপ</b>; ল্যাব ৫ সেকেন্ড পরে থামিয়ে দেয়)।</p>} />
      <PyLab id="lp-while" height={190} trace starter={'balance = 10000\nrate = 8\nyears = 0\n\nwhile balance < 20000:\n    balance = balance + balance * rate / 100\n    years += 1\n\nprint("Years:", years)\n'} tasks={[
        outHas('Run it and read the trace table: 10 years at 8%.', 'চালাও ও ট্রেস টেবিল পড়ো: ৮% এ ১০ বছর।', ['Years: 10']),
        outHas('A bank offers 12%. How many years now?', 'একটি ব্যাংক ১২% দেয়। এখন কত বছর?', ['Years: 7'])
      ]} />

      <h2>{t('break and continue', 'break ও continue')}</h2>
      <Flips items={[
        { icon: '🛑', t: ['break', 'break'], d: ['Leave the loop at once. Example: stop asking for the PIN once it is right.', 'সাথে সাথে লুপ থেকে বের হও। উদাহরণ: PIN সঠিক হলেই আর জিজ্ঞেস না করা।'] },
        { icon: '⏭️', t: ['continue', 'continue'], d: ['Skip the rest of this pass and go to the next one. Example: skip absent students when adding marks.', 'এই পালার বাকি অংশ বাদ দিয়ে পরের পালায় যাও। উদাহরণ: নম্বর যোগের সময় অনুপস্থিতদের বাদ দেওয়া।'] }
      ]} />
      <pre className="code">{'for mark in [78, -1, 92, -1, 45]:   # -1 = absent\n    if mark == -1:\n        continue\n    print(mark)'}</pre>
      <T en={<p>A bKash account allows 3 tries for the PIN. The starter stops when the PIN is right, but stays silent on a wrong try.</p>}
         bn={<p>বিকাশ অ্যাকাউন্টে PIN দেওয়ার সুযোগ ৩ বার। শুরুর কোড PIN সঠিক হলে থামে, কিন্তু ভুল হলে কিছু বলে না।</p>} />
      <PyLab id="lp-pin" height={190} stdin={'1234\n0000\n4821'} starter={'pin = "4821"\n\nfor attempt in range(3):\n    guess = input("PIN: ")\n    if guess == pin:\n        print("Welcome")\n        break\n'} tasks={[
        { en: 'Print “Wrong PIN” after each wrong try (two here, then Welcome).', bn: 'প্রতিটি ভুল চেষ্টার পর “Wrong PIN” প্রিন্ট করো (এখানে দুবার, তারপর Welcome)।', ok: r => !r.error && (r.prog.match(/Wrong PIN/g) || []).length === 2 && r.prog.includes('Welcome') },
        { en: 'Change the input to three wrong PINs: print “Account locked” after the loop (try for-else, or a flag variable).', bn: 'ইনপুটে তিনটি ভুল PIN দাও: লুপের পরে “Account locked” প্রিন্ট করো (for-else বা একটি ফ্ল্যাগ ভেরিয়েবল ব্যবহার করো)।', ok: r => !r.error && (r.prog.match(/Wrong PIN/g) || []).length === 3 && r.prog.includes('Account locked') && !r.prog.includes('Welcome') }
      ]} />
      <SortGame bins={[['break', 'break'], ['continue', 'continue']]} items={[
        { t: ['Searching a roll in the result list: stop once found', 'ফলাফল তালিকায় রোল খোঁজা: পেলেই থামো'], bin: 0, why: ['No need to look further.', 'আর খোঁজার দরকার নেই।'] },
        { t: ['Sending an SMS to every guardian, but skip empty numbers', 'প্রত্যেক অভিভাবককে SMS, তবে খালি নম্বর বাদ'], bin: 1, why: ['Skip one, keep going.', 'একটি বাদ, বাকিগুলো চলবে।'] },
        { t: ['Train seats sold out: stop selling', 'ট্রেনের আসন শেষ: বিক্রি বন্ধ'], bin: 0, why: ['The whole loop ends.', 'পুরো লুপ শেষ।'] },
        { t: ['Adding prices but skipping items marked “free”', 'দাম যোগ, তবে “ফ্রি” পণ্য বাদ'], bin: 1, why: ['Only that item is skipped.', 'শুধু ওই পণ্যটি বাদ।'] }
      ]} />

      <h2>{t('Nested loops and patterns', 'নেস্টেড লুপ ও প্যাটার্ন')}</h2>
      <T en={<p>A loop inside a loop: the inner loop runs completely for every single pass of the outer loop, like the hour and minute hands of a clock. <code>print(x, end="")</code> prints without going to a new line; an empty <code>print()</code> then ends the row.</p>}
         bn={<p>লুপের ভেতরে লুপ: বাইরের লুপের প্রতিটি পালায় ভেতরের লুপ পুরোটা চলে, যেমন ঘড়ির ঘণ্টা ও মিনিটের কাঁটা। <code>print(x, end="")</code> নতুন লাইনে না গিয়ে প্রিন্ট করে; তারপর খালি <code>print()</code> সারিটি শেষ করে।</p>} />
      <PyLab id="lp-star" height={150} starter={'for i in range(1, 4):\n    print("*" * i)\n'} tasks={[
        { en: 'Make 5 rows (*, **, … *****) using two for loops instead of "*" * i.', bn: 'দুটি for লুপ দিয়ে ("*" * i ছাড়া) ৫ সারি বানাও (*, **, … *****)।', ok: (r, c) => outIs('', '', '*\n**\n***\n****\n*****').ok(r, c) && (c.match(/\bfor\b/g) || []).length >= 2 && !c.includes('"*" *') },
        outIs('Number pattern: 1 / 1 2 / 1 2 3 / 1 2 3 4 (one row per line).', 'সংখ্যার প্যাটার্ন: 1 / 1 2 / 1 2 3 / 1 2 3 4 (প্রতি সারি এক লাইনে)।', '1\n1 2\n1 2 3\n1 2 3 4')
      ]} />
    </>
  )
}
