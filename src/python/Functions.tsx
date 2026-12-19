import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, Scenarios } from '../ict/kit'
import { outHas, PyLab } from './PyLab'
import './e.css'

type Fn = 'charge' | 'bmi' | 'grade'
const gradeOf = (m: number) => m >= 80 ? 'A+' : m >= 70 ? 'A' : m >= 60 ? 'A-' : m >= 50 ? 'B' : m >= 40 ? 'C' : m >= 33 ? 'D' : 'F'

/** A function as a machine: inputs go in, one value comes out */
function Machine() {
  const t = useT()
  const [fn, setFn] = useState<Fn>('charge')
  const [amt, setAmt] = useState(2000)
  const [w, setW] = useState(60)
  const [h, setH] = useState(165)
  const [m, setM] = useState(72)
  const call = fn === 'charge' ? `charge(${amt})` : fn === 'bmi' ? `bmi(${w}, ${(h / 100).toFixed(2)})` : `grade(${m})`
  const out = fn === 'charge' ? String(Math.round(amt * 1.85) / 100) : fn === 'bmi' ? (w / (h / 100) ** 2).toFixed(1) : `"${gradeOf(m)}"`
  const inp = fn === 'charge' ? [`amount = ${amt}`] : fn === 'bmi' ? [`weight = ${w}`, `height = ${(h / 100).toFixed(2)}`] : [`mark = ${m}`]
  const purpose = {
    charge: ['bKash cash-out charge: 1.85% of the amount (18.50 Tk per 1000).', 'বিকাশ ক্যাশ-আউট চার্জ: টাকার ১.৮৫% (প্রতি ১০০০ এ ১৮.৫০ টাকা)।'],
    bmi: ['Body Mass Index = weight ÷ height². 18.5 to 25 is healthy.', 'বডি মাস ইনডেক্স = ওজন ÷ উচ্চতা²। ১৮.৫ থেকে ২৫ স্বাস্থ্যকর।'],
    grade: ['HSC letter grade from a mark: 80+ A+, 70 A, 60 A−, 50 B, 40 C, 33 D, below 33 F.', 'নম্বর থেকে HSC লেটার গ্রেড: ৮০+ A+, ৭০ A, ৬০ A−, ৫০ B, ৪০ C, ৩৩ D, ৩৩ এর নিচে F।']
  }[fn]
  return (
    <div className="tool">
      <div className="tool-h">{t('Function machine: put values in, get one answer out', 'ফাংশন মেশিন: মান দাও, একটি উত্তর নাও')}</div>
      <div className="pills">
        <button aria-pressed={fn === 'charge'} onClick={() => setFn('charge')}>{t('bKash charge', 'বিকাশ চার্জ')}</button>
        <button aria-pressed={fn === 'bmi'} onClick={() => setFn('bmi')}>BMI</button>
        <button aria-pressed={fn === 'grade'} onClick={() => setFn('grade')}>{t('Grade', 'গ্রেড')}</button>
      </div>
      <div className="el-ctl">
        {fn === 'charge' && <label>{t('Amount', 'টাকা')}: {t(String(amt), bd(amt))}<input type="range" min={500} max={25000} step={500} value={amt} onChange={e => setAmt(+e.target.value)} /></label>}
        {fn === 'bmi' && <>
          <label>{t('Weight kg', 'ওজন কেজি')}: {t(String(w), bd(w))}<input type="range" min={35} max={110} value={w} onChange={e => setW(+e.target.value)} /></label>
          <label>{t('Height cm', 'উচ্চতা সেমি')}: {t(String(h), bd(h))}<input type="range" min={140} max={195} value={h} onChange={e => setH(+e.target.value)} /></label>
        </>}
        {fn === 'grade' && <label>{t('Mark', 'নম্বর')}: {t(String(m), bd(m))}<input type="range" min={0} max={100} value={m} onChange={e => setM(+e.target.value)} /></label>}
      </div>
      <div className="fm">
        <div className="fm-box"><small>{t('input (parameters)', 'ইনপুট (প্যারামিটার)')}</small>{inp.map(s => <b key={s} style={{ fontSize: 16 }}>{s}</b>)}</div>
        <span className="arrow">→</span>
        <div className="fm-box fn"><small>{t('function', 'ফাংশন')}</small><b>{fn}()</b></div>
        <span className="arrow">→</span>
        <div className="fm-box"><small>{t('output (return)', 'আউটপুট (return)')}</small><b>{out}</b></div>
      </div>
      <div className="el-code">{call} <span className="r">→ {out}</span></div>
      <p className="note">{t(purpose[0], purpose[1])}</p>
    </div>
  )
}

const SCOPE_CODE = ['bonus = 5', 'def add_bonus(mark):', '    total = mark + bonus', '    return total', 'result = add_bonus(78)', 'print(result)', 'print(total)']
const SCOPE_STEPS: { line: number; g: [string, string][]; l: [string, string][] | null; en: string; bn: string; err?: boolean }[] = [
  { line: 0, g: [['bonus', '5']], l: null, en: 'A global variable: made outside every function, visible everywhere.', bn: 'গ্লোবাল ভেরিয়েবল: সব ফাংশনের বাইরে তৈরি, সবখান থেকে দেখা যায়।' },
  { line: 1, g: [['bonus', '5'], ['add_bonus', 'function']], l: null, en: 'def only defines the function. Nothing inside runs yet.', bn: 'def শুধু ফাংশনটি সংজ্ঞায়িত করে। ভেতরের কিছু এখনো চলে না।' },
  { line: 4, g: [['bonus', '5'], ['add_bonus', 'function']], l: [['mark', '78']], en: 'The call add_bonus(78) creates a new local box. The parameter mark gets 78.', bn: 'add_bonus(78) কল করলে নতুন একটি লোকাল বাক্স তৈরি হয়। প্যারামিটার mark পায় ৭৮।' },
  { line: 2, g: [['bonus', '5'], ['add_bonus', 'function']], l: [['mark', '78'], ['total', '83']], en: 'total is local. The function can read the global bonus.', bn: 'total লোকাল। ফাংশনটি গ্লোবাল bonus পড়তে পারে।' },
  { line: 3, g: [['bonus', '5'], ['add_bonus', 'function']], l: [['mark', '78'], ['total', '83']], en: 'return sends 83 back to the caller.', bn: 'return ৮৩ কে কলকারীর কাছে ফেরত পাঠায়।' },
  { line: 4, g: [['bonus', '5'], ['add_bonus', 'function'], ['result', '83']], l: [], en: 'The function finished: its local box is gone. result = 83.', bn: 'ফাংশন শেষ: এর লোকাল বাক্স মুছে গেছে। result = ৮৩।' },
  { line: 5, g: [['bonus', '5'], ['add_bonus', 'function'], ['result', '83']], l: [], en: 'Prints 83.', bn: '৮৩ প্রিন্ট করে।' },
  { line: 6, g: [['bonus', '5'], ['add_bonus', 'function'], ['result', '83']], l: [], en: "NameError: name 'total' is not defined. total lived only inside the function.", bn: "NameError: name 'total' is not defined। total শুধু ফাংশনের ভেতরে ছিল।", err: true }
]

function ScopeLab() {
  const t = useT()
  const [k, setK] = useState(0)
  const s = SCOPE_STEPS[k]
  return (
    <div className="tool">
      <div className="tool-h">{t('Scope stepper: where does each variable live?', 'স্কোপ স্টেপার: কোন ভেরিয়েবল কোথায় থাকে?')}</div>
      <div className="grid2">
        <pre className="sc-code">{SCOPE_CODE.map((c, i) => <div key={i} className={i === s.line ? 'on' : ''}>{i + 1}  {c}</div>)}</pre>
        <div className="sc-frames">
          <div className="sc-frame"><h4>{t('Global', 'গ্লোবাল')}</h4>{s.g.map(([a, b]) => <p key={a}>{a} = {b}</p>)}</div>
          <div className={'sc-frame' + (s.l === null ? ' gone' : s.l.length ? ' loc' : ' gone')}>
            <h4>{t('Local: add_bonus', 'লোকাল: add_bonus')}</h4>
            {s.l && s.l.length ? s.l.map(([a, b]) => <p key={a}>{a} = {b}</p>) : <p style={{ fontWeight: 400, fontFamily: 'var(--font)', fontSize: 14 }}>{s.l === null ? t('(not called yet)', '(এখনো কল হয়নি)') : t('(gone after return)', '(return এর পর মুছে গেছে)')}</p>}
          </div>
        </div>
      </div>
      <p className={'verdict ' + (s.err ? 'no' : 'yes')}>{t(`Step ${k + 1}/${SCOPE_STEPS.length}: `, `ধাপ ${bd(k + 1)}/${bd(SCOPE_STEPS.length)}: `)}{t(s.en, s.bn)}</p>
      <div className="row">
        <button className="btn ghost small" disabled={k === 0} onClick={() => setK(k - 1)}>← {t('Back', 'আগে')}</button>
        <button className="btn small" disabled={k === SCOPE_STEPS.length - 1} onClick={() => setK(k + 1)}>{t('Next step', 'পরের ধাপ')} →</button>
      </div>
    </div>
  )
}

export default function Functions() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">A <b>function</b> is a named block of code that does one job. You write it once and <b>call</b> it whenever you need it, like the “Send Money” button in the bKash app: thousands of people press it every minute, but the code behind it was written once. Functions make programs shorter, easier to read, easier to test and reusable. <code>print()</code>, <code>len()</code> and <code>input()</code> are functions Python already gives you.</p>}
         bn={<p className="lede"><b>ফাংশন</b> হলো নাম দেওয়া কোডের একটি অংশ, যা একটি নির্দিষ্ট কাজ করে। একবার লিখে যখন দরকার তখন <b>কল</b> করা যায়, ঠিক বিকাশ অ্যাপের “Send Money” বাটনের মতো: প্রতি মিনিটে হাজারো মানুষ চাপে, কিন্তু এর পেছনের কোড লেখা হয়েছে একবারই। ফাংশন প্রোগ্রামকে ছোট, সহজপাঠ্য, পরীক্ষাযোগ্য ও পুনর্ব্যবহারযোগ্য করে। <code>print()</code>, <code>len()</code>, <code>input()</code> হলো পাইথনের তৈরি করে দেওয়া ফাংশন।</p>} />

      <Machine />

      <h2>{t('Writing a function', 'ফাংশন লেখা')}</h2>
      <pre className="code">{'def bmi(weight, height):          # def, name, parameters, colon\n    """kg and metres -> BMI"""     # docstring: what it does\n    return round(weight / height ** 2, 1)\n\nprint(bmi(60, 1.65))               # call with arguments -> 22.0'}</pre>
      <T en={<p>The values in the definition are <b>parameters</b>; the values you pass when calling are <b>arguments</b>. <code>return</code> sends the answer back and ends the function. A function without <code>return</code> gives back <code>None</code>.</p>}
         bn={<p>সংজ্ঞায় থাকা নামগুলো হলো <b>প্যারামিটার</b>; কল করার সময় যে মান পাঠানো হয় সেগুলো <b>আর্গুমেন্ট</b>। <code>return</code> উত্তর ফেরত পাঠায় এবং ফাংশন শেষ করে। <code>return</code> না থাকলে ফাংশন <code>None</code> ফেরত দেয়।</p>} />
      <PyLab id="e-bmi" height={190} starter={'def bmi(weight, height):\n    """kg and metres -> BMI"""\n    return round(weight / height ** 2, 1)\n\nprint(bmi(60, 1.65))\n'} tasks={[
        outHas("Print Rafi's BMI: 75 kg, 1.70 m.", 'রাফির BMI প্রিন্ট করো: ৭৫ কেজি, ১.৭০ মিটার।', ['26.0'], ['bmi(75']),
        outHas('Write category(b): "Underweight" below 18.5, "Normal" below 25, otherwise "Overweight". Print category(bmi(75, 1.70)).', 'category(b) লেখো: ১৮.৫ এর নিচে "Underweight", ২৫ এর নিচে "Normal", নইলে "Overweight"। category(bmi(75, 1.70)) প্রিন্ট করো।', ['Overweight'], ['def category'])
      ]} />

      <h2>{t('The function contract', 'ফাংশন কন্ট্রাক্ট (চুক্তি)')}</h2>
      <T en={<p>Before writing a function, a programmer settles its <b>contract</b>: what goes in, what comes out, and what it promises to do. Anyone can then use it without reading its code, just as you use a calculator without opening it.</p>}
         bn={<p>ফাংশন লেখার আগে প্রোগ্রামার এর <b>কন্ট্রাক্ট</b> ঠিক করেন: কী ইনপুট যাবে, কী আউটপুট আসবে, আর এটি কী করার প্রতিশ্রুতি দেয়। তখন যে কেউ কোড না পড়েই এটি ব্যবহার করতে পারে, যেমন ক্যালকুলেটর না খুলেই তুমি ব্যবহার করো।</p>} />
      <Flips items={[
        { icon: '🏷️', t: ['Name', 'নাম'], d: ['charge: says what it does.', 'charge: নামেই বোঝা যায় কী করে।'] },
        { icon: '📥', t: ['Input', 'ইনপুট'], d: ['amount: a number of Taka (int or float), 0 or more.', 'amount: টাকার পরিমাণ (int বা float), ০ বা বেশি।'] },
        { icon: '📤', t: ['Output', 'আউটপুট'], d: ['The charge in Taka, rounded to 2 decimal places.', 'চার্জ, টাকায়, দশমিকের পর ২ ঘর পর্যন্ত।'] },
        { icon: '🎯', t: ['Purpose', 'উদ্দেশ্য'], d: ['Works out the 1.85% bKash cash-out charge. It does not print anything.', 'বিকাশের ১.৮৫% ক্যাশ-আউট চার্জ হিসাব করে। নিজে কিছু প্রিন্ট করে না।'] },
        { icon: '🧪', t: ['Example', 'উদাহরণ'], d: ['charge(1000) → 18.5', 'charge(1000) → 18.5'] }
      ]} />
      <PyLab id="e-charge" height={190} starter={'def charge(amount):\n    # return 1.85% of amount, rounded to 2 decimals\n    pass\n\nfor tk in [1000, 2500, 10000]:\n    print(tk, charge(tk))\n'} tasks={[
        outHas('Complete charge() so the three lines show 18.5, 46.25 and 185.0.', 'charge() সম্পূর্ণ করো যাতে তিন লাইনে 18.5, 46.25 ও 185.0 দেখায়।', ['1000 18.5', '2500 46.25', '10000 185.0'])
      ]} />

      <h2>{t('Local and global variables', 'লোকাল ও গ্লোবাল ভেরিয়েবল')}</h2>
      <T en={<p>A variable made inside a function is <b>local</b>: it exists only while the function runs. A variable made outside is <b>global</b>: functions can read it, but to change it inside a function you must say <code>global name</code> first. Usually it is cleaner to <code>return</code> a new value instead.</p>}
         bn={<p>ফাংশনের ভেতরে তৈরি ভেরিয়েবল <b>লোকাল</b>: ফাংশন চলার সময়টুকুই থাকে। বাইরে তৈরি ভেরিয়েবল <b>গ্লোবাল</b>: ফাংশন এটি পড়তে পারে, কিন্তু ভেতর থেকে বদলাতে হলে আগে <code>global name</code> লিখতে হয়। সাধারণত নতুন মান <code>return</code> করাই বেশি পরিচ্ছন্ন।</p>} />
      <ScopeLab />
      <PyLab id="e-scope" height={170} starter={'visitors = 0   # website visitor counter\n\ndef visit():\n    visitors = visitors + 1\n\nvisit()\nvisit()\nvisit()\nprint(visitors)\n'} tasks={[
        { en: 'Run it and read the error (the function thinks visitors is local).', bn: 'চালাও এবং এররটি পড়ো (ফাংশনটি visitors কে লোকাল ভাবছে)।', ok: r => !!r.error?.includes('UnboundLocalError') },
        { en: 'Fix it with global so it prints 3.', bn: 'global দিয়ে ঠিক করো যাতে ৩ প্রিন্ট হয়।', ok: (r, c) => !r.error && r.prog.trim() === '3' && c.includes('global visitors') }
      ]} />

      <h2>{t('Breaking down a big problem', 'বড় সমস্যাকে ভাগ করা')}</h2>
      <T en={<p>A board result system is too big to write as one piece. <b>Decomposition</b> splits it into small functions, each with one job, that can be written and tested on their own: <code>total()</code> adds marks, <code>grade()</code> turns an average into a letter grade, <code>report()</code> prints one line. If the grading rule changes, only <code>grade()</code> changes.</p>}
         bn={<p>বোর্ডের ফলাফল ব্যবস্থা এক টুকরোয় লেখার পক্ষে অনেক বড়। <b>ডিকম্পোজিশন</b> একে ছোট ছোট ফাংশনে ভাগ করে, প্রতিটির একটি কাজ, যা আলাদাভাবে লেখা ও পরীক্ষা করা যায়: <code>total()</code> নম্বর যোগ করে, <code>grade()</code> গড়কে লেটার গ্রেডে বদলায়, <code>report()</code> এক লাইন প্রিন্ট করে। গ্রেডিংয়ের নিয়ম বদলালে শুধু <code>grade()</code> বদলাতে হয়।</p>} />
      <PyLab id="e-decomp" height={300} starter={'def total(marks):\n    return sum(marks)\n\ndef grade(avg):\n    # 80+ A+, 70 A, 60 A-, 50 B, 40 C, 33 D, else F\n    return "?"\n\ndef report(name, marks):\n    t = total(marks)\n    avg = t / len(marks)\n    print(f"{name}: total {t}, average {avg:.1f}, grade {grade(avg)}")\n\nreport("Rahim", [88, 82, 95])\nreport("Fahim", [58, 55, 66])\nreport("Rakib", [48, 41, 25])\n'} tasks={[
        outHas('Complete grade() so Rahim gets A+, Fahim B and Rakib D.', 'grade() সম্পূর্ণ করো যাতে রহিম A+, ফাহিম B ও রাকিব D পায়।', ['Rahim: total 265, average 88.3, grade A+', 'Fahim: total 179, average 59.7, grade B', 'Rakib: total 114, average 38.0, grade D']),
        outHas('Add one more student of your own who gets an F.', 'নিজের একজন শিক্ষার্থী যোগ করো যে F পায়।', ['grade F'])
      ]} />

      <h2>{t('What would a good programmer do?', 'একজন ভালো প্রোগ্রামার কী করতেন?')}</h2>
      <Scenarios items={[
        { q: ['The same 10 lines that calculate VAT appear in 6 places in a shop app.', 'একটি দোকানের অ্যাপে VAT হিসাবের একই ১০ লাইন ৬ জায়গায় আছে।'], opts: [
          { t: ['Move them into one function vat(price) and call it 6 times', 'একটি vat(price) ফাংশনে নিয়ে ৬ বার কল করা'], good: true, fb: ['Yes. If the VAT rate changes, you fix one place.', 'হ্যাঁ। VAT এর হার বদলালে এক জায়গায় ঠিক করলেই হবে।'] },
          { t: ['Leave them; copying is faster', 'রেখে দেওয়া; কপি করাই দ্রুত'], good: false, fb: ['A rate change would need 6 edits, and one will be missed.', 'হার বদলালে ৬ জায়গায় বদলাতে হবে, একটি বাদ পড়বেই।'] }
        ] },
        { q: ['Your function grade() prints the grade, but another part of the program needs to count A+ results.', 'তোমার grade() ফাংশন গ্রেড প্রিন্ট করে, কিন্তু প্রোগ্রামের অন্য অংশের A+ গুনতে হবে।'], opts: [
          { t: ['Make it return the grade instead of printing', 'প্রিন্ট না করে গ্রেড return করানো'], good: true, fb: ['A returned value can be printed, counted or saved.', 'return করা মান প্রিন্ট, গণনা বা সংরক্ষণ সবই করা যায়।'] },
          { t: ['Read the screen to count', 'স্ক্রিন দেখে গোনা'], good: false, fb: ['Printed text cannot be used by the rest of the program.', 'প্রিন্ট করা টেক্সট প্রোগ্রামের বাকি অংশ ব্যবহার করতে পারে না।'] }
        ] },
        { q: ['Many functions change one global variable and the totals come out wrong.', 'অনেক ফাংশন একটি গ্লোবাল ভেরিয়েবল বদলায় আর যোগফল ভুল আসে।'], opts: [
          { t: ['Pass values in as parameters and return results', 'মান প্যারামিটার হিসেবে পাঠিয়ে ফলাফল return করা'], good: true, fb: ['Then each function can be tested alone.', 'তখন প্রতিটি ফাংশন আলাদাভাবে পরীক্ষা করা যায়।'] },
          { t: ['Add even more global variables', 'আরও গ্লোবাল ভেরিয়েবল যোগ করা'], good: false, fb: ['That makes it harder to find who changed what.', 'এতে কে কী বদলাল খুঁজে পাওয়া আরও কঠিন হয়।'] }
        ] }
      ]} />
    </>
  )
}
