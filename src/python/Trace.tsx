import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, SortGame, type L2 } from '../ict/kit'
import { outIs, PyLab } from './PyLab'
import './c.css'

/** A cell is either given (string) or a blank to fill ([answer]) */
type Cell = string | [string]

const TRUE = ['true', 't', 'yes', 'y', 'হ্যাঁ', 'সত্য']
const FALSE = ['false', 'f', 'no', 'n', 'না', 'মিথ্যা']
const norm = (s: string) => {
  const x = s.trim().toLowerCase().replace(/[০-৯]/g, d => String('০১২৩৪৫৬৭৮৯'.indexOf(d))).replace(/\s+/g, '')
  return TRUE.includes(x) ? 'true' : FALSE.includes(x) ? 'false' : x
}

function TraceGame({ title, code, cols, rows, output }: { title: L2; code: string; cols: L2[]; rows: Cell[][]; output: string }) {
  const t = useT()
  const [val, setVal] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)
  const [shown, setShown] = useState(false)
  const blanks: [string, string][] = []
  rows.forEach((r, i) => r.forEach((c, j) => { if (Array.isArray(c)) blanks.push([`${i}.${j}`, c[0]]) }))
  blanks.push(['out', output])
  const ok = (k: string, a: string) => norm(val[k] ?? '') === norm(a)
  const right = blanks.filter(([k, a]) => ok(k, a)).length
  const input = (k: string, a: string) => (
    <input aria-label={k} value={shown ? a : val[k] ?? ''} readOnly={shown} className={checked || shown ? (shown || ok(k, a) ? 'ok' : 'bad') : ''}
      onChange={e => { setVal({ ...val, [k]: e.target.value }); setChecked(false) }} />
  )
  return (
    <div className="tool c5-tg">
      <div className="tool-h">{t(title[0], title[1])}</div>
      <div className="c5-tgw">
        <pre className="c5-code">{code}</pre>
        <div>
          <div className="tscroll">
            <table className="t small">
              <thead><tr>{cols.map((c, j) => <th key={j}>{t(c[0], c[1])}</th>)}</tr></thead>
              <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => Array.isArray(c) ? <td key={j}>{input(`${i}.${j}`, c[0])}</td> : <td key={j} className="given">{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p>{t('Output', 'আউটপুট')}: {input('out', output)}</p>
        </div>
      </div>
      <div className="c5-row">
        <button className="btn" onClick={() => setChecked(true)}>{t('Check', 'মিলিয়ে দেখো')}</button>
        <button className="btn ghost" onClick={() => setShown(!shown)}>{shown ? t('Hide answers', 'উত্তর লুকাও') : t('Show answers', 'উত্তর দেখাও')}</button>
        <button className="btn ghost small" onClick={() => { setVal({}); setChecked(false); setShown(false) }}>{t('Clear', 'মুছে ফেলো')}</button>
        {checked && !shown && <b className={right === blanks.length ? 'ok' : ''}>{t(`${right} of ${blanks.length} right`, `${bd(blanks.length)} টির মধ্যে ${bd(right)} টি সঠিক`)}</b>}
      </div>
      <p className="note">{t('Write True or False for the conditions (হ্যাঁ/না also works). Bangla digits are fine.', 'শর্তের ঘরে True বা False লেখো (হ্যাঁ/না লিখলেও চলবে)। বাংলা অঙ্কও চলবে।')}</p>
    </div>
  )
}

const SAVE = 'balance = 1000\nmonth = 0\nwhile balance < 2000:\n    balance = balance + 300\n    month = month + 1\nprint(month)'
const BEST = 'marks = [72, 88, 65, 91, 80]\nbest = marks[0]\nfor m in marks:\n    if m > best:\n        best = m\nprint(best)'

export default function Trace() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Pseudocode</b> writes an algorithm in plain, code-like sentences, without worrying about the rules of a real language. A <b>trace table</b> is how you <b>dry run</b> a program on paper: one column per variable, one row per step, so you can see every value change and catch mistakes before the computer does.</p>}
         bn={<p className="lede"><b>সুডোকোড</b> হলো কোনো ভাষার নিয়মের চিন্তা ছাড়া সাধারণ, কোডের মতো বাক্যে অ্যালগরিদম লেখা। <b>ট্রেস টেবিল</b> দিয়ে কাগজে প্রোগ্রাম <b>ড্রাই রান</b> করা হয়: প্রতিটি ভেরিয়েবলের একটি কলাম, প্রতিটি ধাপের একটি সারি, যাতে প্রতিটি মানের পরিবর্তন দেখা যায় এবং কম্পিউটারের আগেই ভুল ধরা পড়ে।</p>} />

      <h2>{t('Pseudocode: an HSC grade', 'সুডোকোড: HSC গ্রেড')}</h2>
      <div className="grid2">
        <div><h3>{t('Pseudocode', 'সুডোকোড')}</h3><pre className="c5-code">{'BEGIN\n  READ marks\n  IF marks >= 80 THEN\n      grade ← "A+"\n  ELSE IF marks >= 70 THEN\n      grade ← "A"\n  ELSE IF marks >= 33 THEN\n      grade ← "Pass"\n  ELSE\n      grade ← "F"\n  PRINT grade\nEND'}</pre></div>
        <div><h3>Python</h3><pre className="c5-code">{'marks = int(input())\nif marks >= 80:\n    grade = "A+"\nelif marks >= 70:\n    grade = "A"\nelif marks >= 33:\n    grade = "Pass"\nelse:\n    grade = "F"\nprint(grade)'}</pre></div>
      </div>
      <T en={<ul><li>There is no fixed syntax; it only has to be clear.</li><li>Keywords such as BEGIN, READ, IF, THEN, PRINT, END are written in capitals.</li><li>One step per line, and steps inside IF or a loop are indented.</li><li>Anyone can turn it into C, Java or Python.</li></ul>}
         bn={<ul><li>নির্দিষ্ট কোনো সিনট্যাক্স নেই; শুধু স্পষ্ট হলেই হলো।</li><li>BEGIN, READ, IF, THEN, PRINT, END এর মতো কিওয়ার্ড বড় হাতের অক্ষরে লেখা হয়।</li><li>প্রতি লাইনে একটি ধাপ, আর IF বা লুপের ভেতরের ধাপগুলো ভেতরে সরিয়ে (ইনডেন্ট) লেখা হয়।</li><li>যে কেউ এটিকে C, Java বা Python এ রূপান্তর করতে পারে।</li></ul>} />

      <h2>{t('Fill the trace table yourself', 'নিজে ট্রেস টেবিল পূরণ করো')}</h2>
      <T en={<p>Nusrat has 1,000 Tk in her bKash savings and adds 300 Tk every month. How many months until she has 2,000 Tk? Fill one row for every pass of the loop.</p>}
         bn={<p>নুসরাতের বিকাশ সঞ্চয়ে আছে ১,০০০ টাকা, প্রতি মাসে সে ৩০০ টাকা জমায়। কত মাস পর তার ২,০০০ টাকা হবে? লুপ যতবার ঘুরবে, প্রতিবারের জন্য একটি সারি পূরণ করো।</p>} />
      <TraceGame title={['Trace table 1: savings loop', 'ট্রেস টেবিল ১: সঞ্চয়ের লুপ']} code={SAVE}
        cols={[['Pass', 'পাস'], ['balance < 2000?', 'balance < 2000?'], ['balance', 'balance'], ['month', 'month']]}
        rows={[
          ['start', '—', '1000', '0'],
          ['1', ['True'], ['1300'], ['1']],
          ['2', ['True'], ['1600'], ['2']],
          ['3', ['True'], ['1900'], ['3']],
          ['4', ['True'], ['2200'], ['4']],
          ['5', ['False'], '—', '—']
        ]} output="4" />
      <TraceGame title={['Trace table 2: highest mark in five subjects', 'ট্রেস টেবিল ২: পাঁচ বিষয়ের সর্বোচ্চ নম্বর']} code={BEST}
        cols={[['m', 'm'], ['m > best?', 'm > best?'], ['best', 'best']]}
        rows={[
          ['—', '—', '72'],
          ['72', ['False'], ['72']],
          ['88', ['True'], ['88']],
          ['65', ['False'], ['88']],
          ['91', ['True'], ['91']],
          ['80', ['False'], ['91']]
        ]} output="91" />

      <h2>{t('Let Python fill the table', 'পাইথনকে দিয়ে টেবিল পূরণ করাও')}</h2>
      <T en={<p>With <b>Trace table</b> ticked, Python records every line it runs and the value of every variable after that line. Changed values are highlighted. Compare it with your table.</p>}
         bn={<p><b>ট্রেস টেবিল</b> টিক দেওয়া থাকলে পাইথন প্রতিটি লাইন চালানোর পর সব ভেরিয়েবলের মান লিখে রাখে। যে মান বদলেছে তা হাইলাইট হয়। তোমার টেবিলের সাথে মিলিয়ে দেখো।</p>} />
      <PyLab id="tr-save" trace height={150} starter={SAVE} tasks={[
        outIs('Run it and compare the table with yours.', 'চালাও এবং টেবিলটি তোমার টেবিলের সাথে মেলাও।', '4'),
        outIs('Nusrat now saves 500 Tk a month. Change the code: how many months now?', 'নুসরাত এখন মাসে ৫০০ টাকা জমায়। কোড বদলাও: এখন কত মাস লাগবে?', '2')
      ]} />
      <PyLab id="tr-best" trace height={150} starter={BEST} tasks={[
        outIs('Run it: the highest mark is printed.', 'চালাও: সর্বোচ্চ নম্বর প্রিন্ট হবে।', '91'),
        { en: 'Change it to find the lowest mark (65).', bn: 'বদলে সর্বনিম্ন নম্বর (৬৫) বের করো।', ok: (r, c) => !r.error && r.prog.trim() === '65' && c.includes('<') }
      ]} />

      <h2>{t('Find the bug with a trace', 'ট্রেস দিয়ে ভুল খোঁজো')}</h2>
      <T en={<p>This program should print the average of 70, 80 and 90, which is 80.0, but prints 30.0. There is no error message: it is a <b>logic error</b>. Run it, look at the <code>total</code> column, and fix the line.</p>}
         bn={<p>এই প্রোগ্রামটির ৭০, ৮০ ও ৯০ এর গড় ৮০.০ প্রিন্ট করার কথা, কিন্তু প্রিন্ট করছে ৩০.০। কোনো এরর বার্তা নেই: এটি <b>লজিক্যাল ভুল</b>। চালাও, <code>total</code> কলামটি দেখো এবং লাইনটি ঠিক করো।</p>} />
      <PyLab id="tr-bug" trace height={160} starter={'marks = [70, 80, 90]\ntotal = 0\nfor m in marks:\n    total = m\navg = total / len(marks)\nprint(avg)'} tasks={[
        outIs('Fix it so it prints 80.0.', 'ঠিক করো যাতে ৮০.০ প্রিন্ট হয়।', '80.0')
      ]} />

      <h2>{t('Three kinds of error', 'তিন ধরনের ভুল')}</h2>
      <SortGame bins={[['Syntax error', 'সিনট্যাক্স ভুল'], ['Runtime error', 'রানটাইম ভুল'], ['Logic error', 'লজিক্যাল ভুল']]} items={[
        { t: ['A missing colon after if marks >= 33', 'if marks >= 33 এর পরে কোলন নেই'], bin: 0, why: ['Breaks the grammar of Python; nothing runs.', 'পাইথনের ব্যাকরণ ভাঙে; কিছুই চলে না।'] },
        { t: ['Dividing the bill by the number of friends, which is 0', 'বিলকে বন্ধুর সংখ্যা দিয়ে ভাগ, যা ০'], bin: 1, why: ['Crashes while running: ZeroDivisionError.', 'চলার সময় থেমে যায়: ZeroDivisionError।'] },
        { t: ['GPA app adds the marks but forgets to divide', 'GPA অ্যাপ নম্বর যোগ করে কিন্তু ভাগ করতে ভুলে যায়'], bin: 2, why: ['Runs fine, wrong answer.', 'ঠিকমতো চলে, উত্তর ভুল।'] },
        { t: ['prnt("Hello")', 'prnt("Hello")'], bin: 1, why: ['In Python a misspelt name is found only when that line runs (NameError).', 'পাইথনে ভুল বানানের নাম ধরা পড়ে শুধু ওই লাইন চলার সময় (NameError)।'] },
        { t: ['Using marks > 33 when the pass mark is 33 or more', 'পাস নম্বর ৩৩ বা বেশি হলেও marks > 33 লেখা'], bin: 2, why: ['A student with exactly 33 is wrongly failed.', 'ঠিক ৩৩ পাওয়া শিক্ষার্থী ভুলভাবে ফেল হয়।'] },
        { t: ['print("Total: " + 500)', 'print("Total: " + 500)'], bin: 1, why: ['Text + number fails while running (TypeError).', 'টেক্সট + সংখ্যা চলার সময় ব্যর্থ হয় (TypeError)।'] },
        { t: ['An unclosed bracket: print("Done"', 'বন্ধ না করা ব্র্যাকেট: print("Done"'], bin: 0, why: ['Python cannot even read the program.', 'পাইথন প্রোগ্রামটি পড়তেই পারে না।'] }
      ]} />
    </>
  )
}
