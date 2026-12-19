import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, SortGame, type L2 } from '../ict/kit'
import { outHas, PyLab } from './PyLab'
import './d.css'

type Ex = { label: L2; steps: { e: string; n: L2 }[] }

/** Expressions solved one operator at a time, in Python's precedence order */
const EXS: Ex[] = [
  { label: ['bKash cash-out', 'বিকাশ ক্যাশ-আউট'], steps: [
    { e: '5000 + 5000 * 1.85 / 100', n: ['Total to deduct for a 5000 Tk cash-out at 1.85%.', '১.৮৫% হারে ৫০০০ টাকা ক্যাশ-আউটে মোট কত কাটবে।'] },
    { e: '5000 + 9250.0 / 100', n: ['* and / come before +. They are equal, so go left to right: * first.', '+ এর আগে * ও /। দুটি সমান স্তরের, তাই বাম থেকে ডানে: আগে *।'] },
    { e: '5000 + 92.5', n: ['Then /. 92.5 Tk is the charge.', 'তারপর /। ৯২.৫ টাকা হলো চার্জ।'] },
    { e: '5092.5', n: ['Finally +.', 'সবশেষে +।'] }
  ] },
  { label: ['Power first', 'আগে ঘাত'], steps: [
    { e: '2 + 3 * 4 ** 2', n: ['Three operators. Which goes first?', 'তিনটি অপারেটর। কোনটি আগে?'] },
    { e: '2 + 3 * 16', n: ['** (power) is highest: 4² = 16.', '** (ঘাত) সবার আগে: ৪² = ১৬।'] },
    { e: '2 + 48', n: ['Then *.', 'তারপর *।'] },
    { e: '50', n: ['Then +. (Left to right without rules would give 400!)', 'তারপর +। (নিয়ম না মেনে বাম থেকে ডানে করলে ৪০০ হতো!)'] }
  ] },
  { label: ['Minutes to hours', 'মিনিট থেকে ঘণ্টা'], steps: [
    { e: '125 // 60 * 60 + 125 % 60', n: ['A 125-minute exam = hours and minutes. Put them back together: do we get 125 again?', '১২৫ মিনিটের পরীক্ষা = কত ঘণ্টা কত মিনিট। আবার জোড়া দিলে কি ১২৫ ফিরে আসে?'] },
    { e: '2 * 60 + 125 % 60', n: ['// is floor division: 125 ÷ 60 = 2.08…, keep only 2 (hours). Same level as *, so left to right: // first.', '// হলো ফ্লোর ডিভিশন: ১২৫ ÷ ৬০ = ২.০৮…, শুধু ২ (ঘণ্টা) রাখে। * এর সমান স্তর, তাই বাম থেকে ডানে: আগে //।'] },
    { e: '120 + 125 % 60', n: ['Then *.', 'তারপর *।'] },
    { e: '120 + 5', n: ['% is the remainder: 125 − 120 = 5 (minutes).', '% হলো ভাগশেষ: ১২৫ − ১২০ = ৫ (মিনিট)।'] },
    { e: '125', n: ['2 hours 5 minutes = 125 minutes. // and % never lose anything.', '২ ঘণ্টা ৫ মিনিট = ১২৫ মিনিট। // ও % কিছুই হারায় না।'] }
  ] },
  { label: ['Brackets', 'বন্ধনী'], steps: [
    { e: '(80 + 90) / 2', n: ['Average of Bangla 80 and English 90.', 'বাংলা ৮০ ও ইংরেজি ৯০ এর গড়।'] },
    { e: '170 / 2', n: ['Brackets () always go first.', 'বন্ধনী () সবসময় আগে।'] },
    { e: '85.0', n: ['/ always gives a float, even when it divides exactly.', '/ সবসময় float দেয়, নিঃশেষে বিভাজ্য হলেও।'] }
  ] },
  { label: ['and / or', 'and / or'], steps: [
    { e: '4.5 >= 4 and 75 > 80 or False', n: ['GPA 4.5, marks 75: is the scholarship rule true?', 'GPA ৪.৫, নম্বর ৭৫: বৃত্তির শর্ত কি সত্য?'] },
    { e: 'True and 75 > 80 or False', n: ['Comparisons come before and/or.', 'তুলনা আগে, and/or পরে।'] },
    { e: 'True and False or False', n: ['75 > 80 is False.', '৭৫ > ৮০ মিথ্যা।'] },
    { e: 'False or False', n: ['and comes before or. True and False = False.', 'or এর আগে and। True and False = False।'] },
    { e: 'False', n: ['False or False = False. No scholarship.', 'False or False = False। বৃত্তি নেই।'] }
  ] },
  { label: ['not', 'not'], steps: [
    { e: 'not 10 % 2 == 0', n: ['Is 10 odd?', '১০ কি বিজোড়?'] },
    { e: 'not 0 == 0', n: ['% first: 10 % 2 = 0.', 'আগে %: ১০ % ২ = ০।'] },
    { e: 'not True', n: ['Then the comparison.', 'তারপর তুলনা।'] },
    { e: 'False', n: ['not True = False: 10 is not odd. (Order of logical operators: not, then and, then or.)', 'not True = False: ১০ বিজোড় নয়। (লজিক্যাল অপারেটরের ক্রম: not, তারপর and, তারপর or।)'] }
  ] }
]

function Stepper() {
  const t = useT()
  const [x, setX] = useState(0)
  const [k, setK] = useState(0)
  const ex = EXS[x]
  const last = ex.steps.length - 1
  return (
    <div className="tool">
      <div className="tool-h">{t('Expression stepper: one operator at a time', 'এক্সপ্রেশন স্টেপার: একবারে একটি অপারেটর')}</div>
      <div className="pills">{EXS.map((e, i) => <button key={i} aria-pressed={x === i} onClick={() => { setX(i); setK(0) }}>{t(e.label[0], e.label[1])}</button>)}</div>
      <div className="d-steps">
        {ex.steps.slice(0, k + 1).map((s, i) => (
          <div key={i} className={'d-step' + (i === k ? ' now' : '') + (i === last ? ' res' : '')}>
            <code>{i === 0 ? '' : '= '}{s.e}</code><small>{t(s.n[0], s.n[1])}</small>
          </div>
        ))}
      </div>
      <div className="d-ctl">
        <button className="btn" disabled={k >= last} onClick={() => setK(k + 1)}>{t('Next step', 'পরের ধাপ')} →</button>
        <button className="btn ghost small" onClick={() => setK(0)}>{t('Start again', 'আবার শুরু')}</button>
      </div>
    </div>
  )
}

export default function Operators() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">An <b>operator</b> is a symbol that does a job on values (the <b>operands</b>). Values and operators together make an <b>expression</b>, which Python works out to one value. <code>price * qty</code> on a shop bill, <code>marks &gt;= 33</code> on a result sheet and <code>pin == "4821"</code> in bKash are all expressions.</p>}
         bn={<p className="lede"><b>অপারেটর</b> হলো এমন চিহ্ন যা মানের (<b>অপারেন্ড</b>) উপর কোনো কাজ করে। মান ও অপারেটর মিলে তৈরি হয় <b>এক্সপ্রেশন</b>, যা পাইথন হিসাব করে একটি মানে পরিণত করে। দোকানের বিলে <code>price * qty</code>, রেজাল্ট শিটে <code>marks &gt;= 33</code>, বিকাশে <code>pin == "4821"</code>, সবই এক্সপ্রেশন।</p>} />

      <h2>{t('Arithmetic operators', 'গাণিতিক অপারেটর')}</h2>
      <table className="t left">
        <thead><tr><th>{t('Operator', 'অপারেটর')}</th><th>{t('Meaning', 'অর্থ')}</th><th>{t('Example', 'উদাহরণ')}</th><th>{t('Result', 'ফল')}</th></tr></thead>
        <tbody>
          {([['+', 'add', 'যোগ', '780 + 120', '900'], ['-', 'subtract', 'বিয়োগ', '1000 - 350', '650'], ['*', 'multiply', 'গুণ', '780 * 2', '1560'], ['/', 'divide (always float)', 'ভাগ (সবসময় float)', '7 / 2', '3.5'],
            ['//', 'floor division (whole part)', 'ফ্লোর ডিভিশন (পূর্ণ অংশ)', '125 // 60', '2'], ['%', 'remainder (modulus)', 'ভাগশেষ (মডুলাস)', '125 % 60', '5'], ['**', 'power', 'ঘাত', '2 ** 10', '1024']] as const).map(r => (
            <tr key={r[0]}><td className="m r">{r[0]}</td><td>{t(r[1], r[2])}</td><td className="m">{r[3]}</td><td className="m">{r[4]}</td></tr>
          ))}
        </tbody>
      </table>

      <h3>{t('bKash cash-out charge', 'বিকাশ ক্যাশ-আউট চার্জ')}</h3>
      <T en={<p>An agent cash-out costs 1.85% of the amount. Run it, then try a bigger amount.</p>}
         bn={<p>এজেন্টের কাছে ক্যাশ-আউটে টাকার ১.৮৫% চার্জ কাটে। চালাও, তারপর বড় অঙ্ক দিয়ে দেখো।</p>} />
      <PyLab id="op-bkash" height={150} starter={'amount = 5000\ncharge = amount * 1.85 / 100\nprint("Charge:", charge)\nprint("Total to deduct:", amount + charge)'} tasks={[
        outHas('Run it: the charge on 5000 Tk is 92.5.', 'চালাও: ৫০০০ টাকায় চার্জ ৯২.৫।', ['Charge: 92.5']),
        outHas('Change the amount to 12000. Charge and total?', 'amount কে 12000 করো। চার্জ ও মোট কত?', ['Charge: 222.0', 'Total to deduct: 12222.0'])
      ]} />

      <h3>{t('// and %: change from an ATM', '// ও %: টাকার নোট ভাঙানো')}</h3>
      <T en={<p>How many 500, 100, 50 and 10 Tk notes make 1270 Tk? <code>//</code> counts the notes, <code>%</code> keeps what is left for the next note. The 500 part is done for you.</p>}
         bn={<p>১২৭০ টাকায় কয়টি ৫০০, ১০০, ৫০ ও ১০ টাকার নোট? <code>//</code> নোট গোনে, <code>%</code> বাকি টাকা পরের নোটের জন্য রাখে। ৫০০ এর অংশটি করে দেওয়া আছে।</p>} />
      <PyLab id="op-notes" height={200} stdin={'1270'} starter={'taka = int(input("Amount: "))\n\nn500 = taka // 500\ntaka = taka % 500\nprint("500 x", n500)\n\n# now 100, 50 and 10 the same way\n'} tasks={[
        outHas('Print all four lines for 1270: 500 x 2, 100 x 2, 50 x 1, 10 x 2.', '১২৭০ এর জন্য চারটি লাইন প্রিন্ট করো: 500 x 2, 100 x 2, 50 x 1, 10 x 2।', ['500 x 2', '100 x 2', '50 x 1', '10 x 2']),
        outHas('Change the input to 3860 and check: 500 x 7, 100 x 3, 50 x 1, 10 x 1.', 'ইনপুট 3860 দিয়ে মিলিয়ে দেখো: 500 x 7, 100 x 3, 50 x 1, 10 x 1।', ['500 x 7', '100 x 3', '50 x 1', '10 x 1'])
      ]} />

      <h2>{t('Relational and logical operators', 'রিলেশনাল ও লজিক্যাল অপারেটর')}</h2>
      <T en={<p><b>Relational</b> operators compare two values and give <code>True</code> or <code>False</code>: <code>==</code> equal, <code>!=</code> not equal, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>. Do not mix up <code>=</code> (store a value) with <code>==</code> (compare). <b>Logical</b> operators join conditions: <code>and</code> (both true), <code>or</code> (at least one true), <code>not</code> (flip).</p>}
         bn={<p><b>রিলেশনাল</b> অপারেটর দুটি মান তুলনা করে <code>True</code> বা <code>False</code> দেয়: <code>==</code> সমান, <code>!=</code> অসমান, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>। <code>=</code> (মান রাখা) আর <code>==</code> (তুলনা) গুলিয়ে ফেলো না। <b>লজিক্যাল</b> অপারেটর শর্ত জোড়া দেয়: <code>and</code> (দুটোই সত্য), <code>or</code> (অন্তত একটি সত্য), <code>not</code> (উল্টে দেয়)।</p>} />
      <SortGame bins={[['True', 'True'], ['False', 'False']]} items={[
        { t: ['gpa = 4.83 →  gpa >= 5', 'gpa = 4.83 →  gpa >= 5'], bin: 1, why: ['4.83 is less than 5.', '৪.৮৩ পাঁচের কম।'] },
        { t: ['marks = 33 →  marks >= 33', 'marks = 33 →  marks >= 33'], bin: 0, why: ['>= includes equal: 33 is a pass.', '>= সমানও ধরে: ৩৩ পাস।'] },
        { t: ['pin = "4821" →  pin != "4821"', 'pin = "4821" →  pin != "4821"'], bin: 1, why: ['They are equal, so != is False.', 'দুটি সমান, তাই != মিথ্যা।'] },
        { t: ['age = 17 →  age >= 18 and has_nid', 'age = 17 →  age >= 18 and has_nid'], bin: 1, why: ['and needs both; the first is already False.', 'and এ দুটোই লাগে; প্রথমটিই মিথ্যা।'] },
        { t: ['balance = 300 →  balance < 50 or balance > 200', 'balance = 300 →  balance < 50 or balance > 200'], bin: 0, why: ['or needs only one: 300 > 200.', 'or এ একটিই যথেষ্ট: ৩০০ > ২০০।'] },
        { t: ['not 7 % 2 == 0', 'not 7 % 2 == 0'], bin: 0, why: ['7 % 2 is 1, so == 0 is False, and not False is True: 7 is odd.', '৭ % ২ = ১, তাই == ০ মিথ্যা, not False = True: ৭ বিজোড়।'] }
      ]} />

      <h3>{t('Leap year: and, or together', 'অধিবর্ষ: and ও or একসাথে')}</h3>
      <T en={<p>A year is a <b>leap year</b> if it divides by 4 but not by 100, <em>or</em> if it divides by 400. That is why 2024 had a 29 February but 1900 did not. The starter only checks “divides by 4”, so it is wrong for 1900.</p>}
         bn={<p>কোনো বছর <b>অধিবর্ষ</b> হবে যদি ৪ দিয়ে বিভাজ্য হয় কিন্তু ১০০ দিয়ে নয়, <em>অথবা</em> ৪০০ দিয়ে বিভাজ্য হয়। এজন্যই ২০২৪ সালে ২৯ ফেব্রুয়ারি ছিল, ১৯০০ সালে ছিল না। শুরুর কোড শুধু “৪ দিয়ে বিভাজ্য” দেখে, তাই ১৯০০ এর জন্য ভুল।</p>} />
      <PyLab id="op-leap" height={120} stdin={'1900'} starter={'year = int(input("Year: "))\nleap = year % 4 == 0\nprint(leap)'} tasks={[
        { en: 'Fix the rule so that 1900 prints False.', bn: 'নিয়ম ঠিক করো যেন 1900 দিলে False আসে।', ok: (r, c) => !r.error && r.out.startsWith('Year: 1900') && r.prog.trim().endsWith('False') && c.includes('100') },
        { en: 'Now give 2000 as input: it must print True.', bn: 'এবার ইনপুট 2000 দাও: True আসতে হবে।', ok: (r, c) => !r.error && r.out.startsWith('Year: 2000') && r.prog.trim().endsWith('True') && c.includes('400') }
      ]} />

      <h2>{t('Assignment operators', 'অ্যাসাইনমেন্ট অপারেটর')}</h2>
      <T en={<p><code>=</code> stores a value. The short forms change a variable using its own value: <code>balance += 500</code> means <code>balance = balance + 500</code>.</p>}
         bn={<p><code>=</code> মান রাখে। সংক্ষিপ্ত রূপগুলো ভেরিয়েবলের নিজের মান দিয়েই তাকে বদলায়: <code>balance += 500</code> মানে <code>balance = balance + 500</code>।</p>} />
      <Flips items={[
        { icon: '➕', t: ['balance += 500', 'balance += 500'], d: ['Cash-in 500 Tk: balance = balance + 500.', '৫০০ টাকা ক্যাশ-ইন: balance = balance + 500।'] },
        { icon: '➖', t: ['balance -= 92.5', 'balance -= 92.5'], d: ['Charge deducted: balance = balance − 92.5.', 'চার্জ কাটা: balance = balance − 92.5।'] },
        { icon: '✖️', t: ['price *= 2', 'price *= 2'], d: ['Price doubled.', 'দাম দ্বিগুণ।'] },
        { icon: '➗', t: ['bill /= 4', 'bill /= 4'], d: ['Restaurant bill shared by 4 friends.', 'রেস্টুরেন্টের বিল ৪ বন্ধুর মধ্যে ভাগ।'] },
        { icon: '🔢', t: ['count += 1', 'count += 1'], d: ['Add one: used in every counting loop.', 'এক বাড়ানো: প্রতিটি গণনার লুপে লাগে।'] }
      ]} />

      <h2>{t('Precedence: who goes first?', 'অগ্রাধিকার: কে আগে?')}</h2>
      <T en={<p>Like BODMAS in maths, Python has an order. Highest first: <code>()</code> → <code>**</code> → <code>* / // %</code> → <code>+ -</code> → comparisons <code>== != &gt; &lt; &gt;= &lt;=</code> → <code>not</code> → <code>and</code> → <code>or</code>. Equal levels go left to right (except <code>**</code>, which goes right to left). When in doubt, use brackets.</p>}
         bn={<p>গণিতের BODMAS এর মতো পাইথনেরও একটি ক্রম আছে। সবার আগে: <code>()</code> → <code>**</code> → <code>* / // %</code> → <code>+ -</code> → তুলনা <code>== != &gt; &lt; &gt;= &lt;=</code> → <code>not</code> → <code>and</code> → <code>or</code>। সমান স্তরে বাম থেকে ডানে (শুধু <code>**</code> ডান থেকে বামে)। সন্দেহ হলে বন্ধনী দাও।</p>} />
      <Stepper />
      <p className="note">{t(`${EXS.length} expressions to step through. Try to say the next line before you press the button.`, `${bd(EXS.length)}টি এক্সপ্রেশন। বোতাম চাপার আগে পরের লাইনটি নিজে বলার চেষ্টা করো।`)}</p>
    </>
  )
}
