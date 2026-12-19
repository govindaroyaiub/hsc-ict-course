import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, SortGame } from '../ict/kit'
import { PyLab, type PyTask } from './PyLab'
import type { PyResult } from './py'
import './d.css'

const LADDER: [number, string, string][] = [[80, 'A+', '5.00'], [70, 'A', '4.00'], [60, 'A-', '3.50'], [50, 'B', '3.00'], [40, 'C', '2.00'], [33, 'D', '1.00']]

/** Last word the program printed */
const lastWord = (r: PyResult) => r.prog.trim().split(/\s+/).pop()
/** Task: with this input, the last printed word is `want` */
const gives = (en: string, bn: string, prompt: string, input: string, want: string, code: string[] = []): PyTask => ({
  en, bn, ok: (r, c) => !r.error && r.out.startsWith(prompt + input) && lastWord(r) === want && code.every(s => c.includes(s))
})

function Ladder() {
  const t = useT()
  const [m, setM] = useState(65)
  const hit = LADDER.findIndex(([lo]) => m >= lo)
  const k = hit < 0 ? LADDER.length : hit
  const grade = hit < 0 ? ['F', '0.00'] : [LADDER[hit][1], LADDER[hit][2]]
  return (
    <div className="tool">
      <div className="tool-h">{t('The if-elif ladder: move the marks', 'if-elif মই: নম্বর সরাও')}</div>
      <div className="d-big">
        <label className="fld"><span>{t('Marks', 'নম্বর')}: <b className="m">{t(String(m), bd(m))}</b></span>
          <input className="d-range" type="range" min={0} max={100} value={m} onChange={e => setM(+e.target.value)} /></label>
        <div><b>{grade[0]}</b> <span className="m">GP {grade[1]}</span></div>
      </div>
      <div className="d-ladder">
        {LADDER.map(([lo, g], i) => (
          <div key={g} className={'d-rung ' + (i < k ? 'no' : i === k ? 'yes' : 'skip')}>
            <span>{i === 0 ? 'if' : 'elif'} marks &gt;= {lo}:</span><span className="d-tag">{i < k ? 'False' : i === k ? 'True' : t('not checked', 'যাচাই হয়নি')}</span><b>{g}</b>
          </div>
        ))}
        <div className={'d-rung ' + (k === LADDER.length ? 'yes' : 'skip')}><span>else:</span><span className="d-tag">{k === LADDER.length ? t('runs', 'চলে') : t('not reached', 'পৌঁছায়নি')}</span><b>F</b></div>
      </div>
      <p className="note">{t('Python checks from the top and stops at the first True. Everything below it is skipped, which is why the order matters.', 'পাইথন ওপর থেকে যাচাই করে এবং প্রথম True পেলেই থামে। তার নিচের সব বাদ পড়ে, তাই ক্রম গুরুত্বপূর্ণ।')}</p>
    </div>
  )
}

export default function Decisions() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">Programs normally run line by line from top to bottom. A <b>decision</b> (conditional statement) lets the program choose a path: pass or fail, enough balance or not, green light or red. In Python we write these with <code>if</code>, <code>elif</code> and <code>else</code>, and the lines that belong to each branch are pushed in (<b>indented</b>) by 4 spaces.</p>}
         bn={<p className="lede">প্রোগ্রাম সাধারণত ওপর থেকে নিচে লাইন ধরে চলে। <b>সিদ্ধান্ত</b> (কন্ডিশনাল স্টেটমেন্ট) দিয়ে প্রোগ্রাম পথ বেছে নেয়: পাস না ফেল, ব্যালেন্স যথেষ্ট কি না, সবুজ বাতি না লাল। পাইথনে এগুলো লেখা হয় <code>if</code>, <code>elif</code> ও <code>else</code> দিয়ে, আর প্রতিটি শাখার লাইনগুলো ৪টি স্পেস ভেতরে (<b>ইনডেন্ট</b>) রাখতে হয়।</p>} />

      <h2>{t('if and if-else', 'if ও if-else')}</h2>
      <pre className="code">{'if condition:\n    # runs only when condition is True\nelse:\n    # runs when it is False'}</pre>
      <T en={<p>Do not forget the colon <code>:</code> at the end of the <code>if</code> and <code>else</code> lines. The starter prints “Pass” but says nothing to a student with 25. Add the <code>else</code>.</p>}
         bn={<p><code>if</code> ও <code>else</code> লাইনের শেষে কোলন <code>:</code> ভুলো না। শুরুর কোড “Pass” লেখে, কিন্তু ২৫ পাওয়া শিক্ষার্থীকে কিছুই বলে না। <code>else</code> যোগ করো।</p>} />
      <PyLab id="dc-pass" height={140} stdin={'25'} starter={'marks = int(input("Marks: "))\nif marks >= 33:\n    print("Pass")\n'} tasks={[
        gives('With 25, print Fail (use else).', '২৫ হলে Fail প্রিন্ট করো (else ব্যবহার করো)।', 'Marks: ', '25', 'Fail', ['else']),
        gives('Check the edge: with exactly 33 it must print Pass.', 'সীমানা যাচাই: ঠিক ৩৩ হলে Pass আসতে হবে।', 'Marks: ', '33', 'Pass', ['else'])
      ]} />

      <h2>{t('if-elif-else: the HSC grade ladder', 'if-elif-else: HSC গ্রেডের মই')}</h2>
      <T en={<p>When there are more than two paths, use <code>elif</code> (“else if”). The board turns marks into a letter grade like this: 80 and above A+, 70 A, 60 A−, 50 B, 40 C, 33 D, below 33 F.</p>}
         bn={<p>দুইয়ের বেশি পথ থাকলে <code>elif</code> (“else if”) ব্যবহার করো। বোর্ড এভাবে নম্বরকে লেটার গ্রেডে বদলায়: ৮০ বা বেশি A+, ৭০ A, ৬০ A−, ৫০ B, ৪০ C, ৩৩ D, ৩৩ এর কম F।</p>} />
      <Ladder />
      <PyLab id="dc-grade" height={220} stdin={'65'} starter={'marks = int(input("Marks: "))\nif marks >= 80:\n    print("A+")\nelif marks >= 70:\n    print("A")\nelse:\n    print("F")\n'} tasks={[
        gives('Complete the ladder: 65 must give A-.', 'মইটি সম্পূর্ণ করো: ৬৫ দিলে A- আসবে।', 'Marks: ', '65', 'A-'),
        gives('45 must give C.', '৪৫ দিলে C আসবে।', 'Marks: ', '45', 'C'),
        gives('35 must give D.', '৩৫ দিলে D আসবে।', 'Marks: ', '35', 'D')
      ]} />
      <div className="tip">{t('Order trap: if the first line were “if marks >= 33: D”, then a student with 95 would also get D, because Python stops at the first True. Check the biggest cut-off first.', 'ক্রমের ফাঁদ: প্রথম লাইন যদি হতো “if marks >= 33: D”, তাহলে ৯৫ পাওয়া শিক্ষার্থীও D পেত, কারণ পাইথন প্রথম True তেই থামে। সবচেয়ে বড় সীমা আগে যাচাই করো।')}</div>

      <h2>{t('Electricity bill in slabs', 'ধাপে ধাপে বিদ্যুৎ বিল')}</h2>
      <T en={<p>Electricity in Bangladesh is billed in <b>slabs</b>: the more units you use, the higher the rate for the extra units. With these example rates: the first 100 units cost 5 Tk each, units 101–200 cost 7 Tk each, and every unit above 200 costs 10 Tk. (Real tariffs are set by BERC and change; these numbers are for practice.)</p>}
         bn={<p>বাংলাদেশে বিদ্যুৎ বিল হয় <b>ধাপে (স্ল্যাবে)</b>: যত বেশি ইউনিট, বাড়তি ইউনিটের দর তত বেশি। এই উদাহরণ দরে: প্রথম ১০০ ইউনিট প্রতিটি ৫ টাকা, ১০১–২০০ ইউনিট প্রতিটি ৭ টাকা, আর ২০০ এর বেশি প্রতিটি ইউনিট ১০ টাকা। (আসল দর BERC ঠিক করে ও বদলায়; এই সংখ্যাগুলো অনুশীলনের জন্য।)</p>} />
      <PyLab id="dc-bill" height={200} stdin={'250'} starter={'units = int(input("Units: "))\n\nif units <= 100:\n    bill = units * 5\n# add the other two slabs with elif and else\n\nprint("Bill:", bill, "Tk")\n'} tasks={[
        { en: '250 units: 100×5 + 100×7 + 50×10 = 1700 Tk.', bn: '২৫০ ইউনিট: ১০০×৫ + ১০০×৭ + ৫০×১০ = ১৭০০ টাকা।', ok: r => !r.error && r.out.startsWith('Units: 250') && r.prog.includes('Bill: 1700 Tk') },
        { en: '150 units must give 850 Tk.', bn: '১৫০ ইউনিটে ৮৫০ টাকা আসতে হবে।', ok: r => !r.error && r.out.startsWith('Units: 150') && r.prog.includes('Bill: 850 Tk') },
        { en: '80 units must give 400 Tk.', bn: '৮০ ইউনিটে ৪০০ টাকা আসতে হবে।', ok: (r, c) => !r.error && r.out.startsWith('Units: 80') && r.prog.includes('Bill: 400 Tk') && c.includes('elif') }
      ]} />

      <h2>{t('Nested if: a recharge offer', 'নেস্টেড if: রিচার্জ অফার')}</h2>
      <T en={<p>An <code>if</code> can sit inside another <code>if</code>. A mobile operator's offer: recharge 100 Tk or more and get a bonus; new SIMs get a bigger one.</p>}
         bn={<p>একটি <code>if</code> এর ভেতরে আরেকটি <code>if</code> থাকতে পারে। মোবাইল অপারেটরের অফার: ১০০ টাকা বা বেশি রিচার্জে বোনাস; নতুন সিমে আরও বেশি।</p>} />
      <pre className="code">{'if amount >= 100:\n    if new_sim:\n        print("2 GB bonus")\n    else:\n        print("1 GB bonus")\nelse:\n    print("No bonus")'}</pre>
      <SortGame bins={[['2 GB bonus', '2 GB bonus'], ['1 GB bonus', '1 GB bonus'], ['No bonus', 'No bonus']]} items={[
        { t: ['amount = 150, new_sim = True', 'amount = 150, new_sim = True'], bin: 0, why: ['Both conditions True.', 'দুটি শর্তই সত্য।'] },
        { t: ['amount = 150, new_sim = False', 'amount = 150, new_sim = False'], bin: 1, why: ['Outer True, inner else.', 'বাইরেরটি সত্য, ভেতরে else।'] },
        { t: ['amount = 50, new_sim = True', 'amount = 50, new_sim = True'], bin: 2, why: ['Outer False: the inner if is never checked.', 'বাইরেরটি মিথ্যা: ভেতরের if যাচাই-ই হয় না।'] },
        { t: ['amount = 100, new_sim = False', 'amount = 100, new_sim = False'], bin: 1, why: ['>= includes 100.', '>= এ ১০০ ও ধরা হয়।'] }
      ]} />

      <h2>{t('Which structure fits?', 'কোন কাঠামো মানায়?')}</h2>
      <SortGame bins={[['if', 'if'], ['if-else', 'if-else'], ['if-elif-else', 'if-elif-else']]} items={[
        { t: ['Show “Low balance!” when the bKash balance is below 50 Tk', 'বিকাশ ব্যালেন্স ৫০ টাকার কম হলে “Low balance!” দেখাও'], bin: 0, why: ['Only one action, nothing otherwise.', 'শুধু একটি কাজ, না হলে কিছু নয়।'] },
        { t: ['Print Pass or Fail', 'Pass অথবা Fail প্রিন্ট করো'], bin: 1, why: ['Exactly two paths.', 'ঠিক দুটি পথ।'] },
        { t: ['Letter grade from marks', 'নম্বর থেকে লেটার গ্রেড'], bin: 2, why: ['Seven paths.', 'সাতটি পথ।'] },
        { t: ['Traffic light: red stop, yellow wait, green go', 'ট্রাফিক বাতি: লাল থামো, হলুদ অপেক্ষা, সবুজ চলো'], bin: 2, why: ['Three paths.', 'তিনটি পথ।'] },
        { t: ['Even or odd number', 'জোড় না বিজোড়'], bin: 1, why: ['n % 2 == 0 or not.', 'n % 2 == 0 কি না।'] },
        { t: ['Give a 10% discount if the bill is over 1000 Tk', 'বিল ১০০০ টাকার বেশি হলে ১০% ছাড়'], bin: 0, why: ['Change the bill only in one case.', 'শুধু এক ক্ষেত্রে বিল বদলায়।'] }
      ]} />
    </>
  )
}
