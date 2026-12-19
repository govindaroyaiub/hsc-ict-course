import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { SortGame } from '../ict/kit'
import { outHas, PyLab } from './PyLab'
import './e.css'

type Mode = 'r' | 'w' | 'a'
const OLD = 'Rahim,88\nNusrat,84\n'
const NEW = 'Tanvir,72\n'

/** What each open() mode does to a file */
function ModeLab() {
  const t = useT()
  const [mode, setMode] = useState<Mode>('w')
  const [exists, setExists] = useState(true)
  const before = exists ? OLD : null
  let after: string | null = before, read: string | null = null, err = false
  if (mode === 'r') { if (exists) read = OLD; else err = true }
  if (mode === 'w') after = NEW
  if (mode === 'a') after = (before ?? '') + NEW
  const code = mode === 'r' ? 'with open("marks.txt", "r") as f:\n    print(f.read())' : `with open("marks.txt", "${mode}") as f:\n    f.write("Tanvir,72\\n")`
  const note: Record<Mode, [string, string]> = {
    r: ['Read: the file must already exist. Nothing is changed.', 'পড়া: ফাইলটি আগে থেকেই থাকতে হবে। কিছুই বদলায় না।'],
    w: ['Write: creates the file if needed, and ERASES everything already in it first.', 'লেখা: দরকার হলে ফাইল তৈরি করে, আর আগের সবকিছু আগে মুছে ফেলে।'],
    a: ['Append: creates the file if needed and adds to the end. Old lines are kept.', 'যোগ করা: দরকার হলে ফাইল তৈরি করে এবং শেষে যোগ করে। পুরোনো লাইন থাকে।']
  }
  return (
    <div className="tool">
      <div className="tool-h">{t('File mode lab: what happens to marks.txt?', 'ফাইল মোড ল্যাব: marks.txt এর কী হয়?')}</div>
      <div className="row">
        <div className="pills">{(['r', 'w', 'a'] as Mode[]).map(m => <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>"{m}"</button>)}</div>
        <label className="check" style={{ minHeight: 0 }}><input type="checkbox" checked={exists} onChange={e => setExists(e.target.checked)} />{t('marks.txt already exists', 'marks.txt আগে থেকেই আছে')}</label>
      </div>
      <pre className="code" style={{ margin: '10px 0' }}>{code}</pre>
      <div className="fmode">
        <div><b>{t('Before', 'আগে')}</b><pre>{before ?? t('(no file)', '(ফাইল নেই)')}</pre></div>
        <div><b>{mode === 'r' ? t('Printed', 'প্রিন্ট হলো') : t('After', 'পরে')}</b>
          <pre>{err ? <span className="bad">FileNotFoundError</span> : mode === 'r' ? read : after}</pre></div>
      </div>
      <p className="note">{t(note[mode][0], note[mode][1])}</p>
    </div>
  )
}

const MARKS_TXT = 'Rahim,88\\nNusrat,84\\nTanvir,72\\nMim,93\\nFahim,61\\nRakib,55\\n'

export default function Files() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">Variables live in <b>RAM</b>, which is wiped when the program ends or the power goes. A <b>file</b> is kept on storage (SSD, hard disk, pen drive), so the data is still there tomorrow. That is why the board keeps results in files and databases, your phone saves contacts, and a game saves your high score.</p>}
         bn={<p className="lede">ভেরিয়েবল থাকে <b>RAM</b> এ, যা প্রোগ্রাম শেষ হলে বা বিদ্যুৎ গেলে মুছে যায়। <b>ফাইল</b> থাকে স্টোরেজে (SSD, হার্ডডিস্ক, পেনড্রাইভ), তাই ডেটা পরের দিনও থাকে। এজন্যই বোর্ড ফলাফল ফাইল ও ডেটাবেজে রাখে, ফোন কন্টাক্ট সেভ করে, আর গেম তোমার হাই স্কোর মনে রাখে।</p>} />

      <h2>{t('Opening a file', 'ফাইল খোলা')}</h2>
      <T en={<p><code>open(name, mode)</code> opens a file. Writing it inside <code>with</code> closes the file automatically when the block ends, even if an error happens. Text files are read and written as strings; <code>\n</code> ends a line.</p>}
         bn={<p><code>open(name, mode)</code> দিয়ে ফাইল খোলা হয়। <code>with</code> এর ভেতরে লিখলে ব্লক শেষে ফাইলটি নিজে থেকেই বন্ধ হয়, এরর হলেও। টেক্সট ফাইল স্ট্রিং হিসেবে পড়া ও লেখা হয়; <code>\n</code> দিয়ে লাইন শেষ হয়।</p>} />
      <ModeLab />

      <h2>{t('Write, then read', 'লেখা, তারপর পড়া')}</h2>
      <PyLab id="e-write" height={190} starter={'with open("marks.txt", "w") as f:\n    f.write("Rahim,88\\n")\n    f.write("Nusrat,84\\n")\n\nwith open("marks.txt", "r") as f:\n    print(f.read())\n'} tasks={[
        outHas('Just run it: the file is written and read back.', 'শুধু চালাও: ফাইলে লেখা হয় এবং আবার পড়া হয়।', ['Rahim,88', 'Nusrat,84']),
        outHas('Between the two blocks, open the file in "a" mode and add Tanvir,72. All three lines should print.', 'দুই ব্লকের মাঝে ফাইলটি "a" মোডে খুলে Tanvir,72 যোগ করো। তিনটি লাইনই প্রিন্ট হওয়া উচিত।', ['Rahim,88', 'Nusrat,84', 'Tanvir,72'], ['"a"'])
      ]} />
      <T en={<p>The file stays in this page's memory between runs, so you can write in one box and read it in the next. On your own PC it is saved in the same folder as your program.</p>}
         bn={<p>পেজটি খোলা থাকা পর্যন্ত ফাইলটি থেকে যায়, তাই এক বক্সে লিখে পরের বক্সে পড়া যায়। নিজের পিসিতে এটি প্রোগ্রামের ফোল্ডারেই সংরক্ষিত হয়।</p>} />

      <h2>{t('Reading line by line', 'লাইন ধরে ধরে পড়া')}</h2>
      <table className="t left">
        <thead><tr><th>{t('Code', 'কোড')}</th><th>{t('Gives', 'যা দেয়')}</th></tr></thead>
        <tbody>
          <tr><td className="m">f.read()</td><td>{t('the whole file as one string', 'পুরো ফাইল একটি স্ট্রিং হিসেবে')}</td></tr>
          <tr><td className="m">f.readline()</td><td>{t('the next single line', 'পরের একটি লাইন')}</td></tr>
          <tr><td className="m">f.readlines()</td><td>{t('a list of all lines', 'সব লাইনের একটি লিস্ট')}</td></tr>
          <tr><td className="m">for line in f:</td><td>{t('one line per loop round (best for big files)', 'লুপের প্রতি ঘূর্ণনে একটি লাইন (বড় ফাইলের জন্য সেরা)')}</td></tr>
        </tbody>
      </table>

      <h2>{t('A data-processing pipeline: marks.txt → merit list', 'ডেটা প্রসেসিং পাইপলাইন: marks.txt → মেধাতালিকা')}</h2>
      <T en={<p>Real programs read raw data, clean it, calculate, and save the result for others. Each step's output is the next step's input, like water through a pipe.</p>}
         bn={<p>আসল প্রোগ্রাম কাঁচা ডেটা পড়ে, পরিষ্কার করে, হিসাব করে এবং অন্যদের জন্য ফলাফল সংরক্ষণ করে। এক ধাপের আউটপুট পরের ধাপের ইনপুট, ঠিক পাইপের ভেতর দিয়ে পানির মতো।</p>} />
      <div className="pipe">
        <div><b>1. {t('Read', 'পড়া')}</b><code>for line in f</code></div>
        <div><b>2. {t('Clean', 'পরিষ্কার')}</b><code>line.strip()</code></div>
        <div><b>3. {t('Split', 'ভাগ')}</b><code>split(",")</code></div>
        <div><b>4. {t('Convert', 'রূপান্তর')}</b><code>int(mark)</code></div>
        <div><b>5. {t('Process', 'প্রসেস')}</b><code>sort, avg</code></div>
        <div><b>6. {t('Write', 'লেখা')}</b><code>merit.txt</code></div>
      </div>
      <PyLab id="e-pipe" height={330} starter={`# raw data from the exam office
with open("marks.txt", "w") as f:
    f.write("${MARKS_TXT}")

students = []
with open("marks.txt", "r") as f:
    for line in f:
        name, mark = line.strip().split(",")
        students.append((name, int(mark)))

print(students)

# 1) print the average mark
# 2) sort high to low and write merit.txt like "1. Mim 93"
# 3) read merit.txt and print it
`} tasks={[
        outHas('Print the average mark of the six students.', 'ছয়জনের গড় নম্বর প্রিন্ট করো।', ['75.5']),
        { en: 'Write merit.txt sorted high to low as "1. Mim 93" … "6. Rakib 55", then read it back and print it.', bn: 'merit.txt এ বড় থেকে ছোট ক্রমে "1. Mim 93" … "6. Rakib 55" লেখো, তারপর পড়ে প্রিন্ট করো।', ok: (r, c) => !r.error && c.includes('merit.txt') && /1\. Mim 93\s*\n2\. Rahim 88\s*\n3\. Nusrat 84\s*\n4\. Tanvir 72\s*\n5\. Fahim 61\s*\n6\. Rakib 55/.test(r.prog) }
      ]} />
      <p className="note">{t('Hint: students.sort(key=lambda s: s[1], reverse=True) sorts by the mark. enumerate(students, 1) gives the rank.', 'ইঙ্গিত: students.sort(key=lambda s: s[1], reverse=True) নম্বর অনুযায়ী সাজায়। enumerate(students, 1) দিয়ে ক্রমিক নম্বর পাওয়া যায়।')}</p>

      <h2>{t('Which mode?', 'কোন মোড?')}</h2>
      <SortGame bins={[['"r"', '"r"'], ['"w"', '"w"'], ['"a"', '"a"']]} items={[
        { t: ['Add today\'s bKash transactions to the end of a log file', 'আজকের বিকাশ লেনদেন লগ ফাইলের শেষে যোগ করা'], bin: 2, why: ['Keep the old entries.', 'পুরোনো এন্ট্রি রাখতে হবে।'] },
        { t: ['Show the saved high score when a game starts', 'গেম শুরুর সময় সেভ করা হাই স্কোর দেখানো'], bin: 0, why: ['Only reading.', 'শুধু পড়া।'] },
        { t: ['Save a fresh merit list, replacing yesterday\'s', 'গতকালেরটি বাদ দিয়ে নতুন মেধাতালিকা সেভ করা'], bin: 1, why: ['Old content should go.', 'পুরোনো লেখা মুছে যাবে।'] },
        { t: ['Add a new contact to contacts.txt', 'contacts.txt এ নতুন কন্টাক্ট যোগ করা'], bin: 2, why: ['Do not lose the others.', 'বাকিগুলো হারানো যাবে না।'] },
        { t: ['Load the list of HSC subjects into a program', 'HSC এর বিষয়ের তালিকা প্রোগ্রামে লোড করা'], bin: 0, why: ['Reading data in.', 'ডেটা পড়া।'] },
        { t: ['Export this month\'s electricity bill as a new receipt file', 'এই মাসের বিদ্যুৎ বিল নতুন রসিদ ফাইল হিসেবে তৈরি করা'], bin: 1, why: ['A new file written from scratch.', 'শুরু থেকে লেখা নতুন ফাইল।'] }
      ]} />
    </>
  )
}
