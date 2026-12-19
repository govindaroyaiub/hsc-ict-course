import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, SortGame, type L2 } from '../ict/kit'
import './c.css'

type Gen = { id: string; name: L2; level: number; code: string; tr: L2; langs: string; pro: L2; con: L2 }

/** The same job (add 50 Tk to a balance of 100 Tk) written in each generation of language */
const GENS: Gen[] = [
  { id: '1GL', name: ['Machine language', 'মেশিন ভাষা'], level: 5, code: '10110000 01100100\n00000100 00110010',
    tr: ['None: the CPU runs it directly', 'লাগে না: CPU সরাসরি চালায়'], langs: '0 / 1',
    pro: ['Fastest; no translation needed.', 'সবচেয়ে দ্রুত; অনুবাদ লাগে না।'],
    con: ['Only 0s and 1s, different for every CPU, very hard to write and debug.', 'শুধু ০ ও ১, প্রতিটি CPU এর জন্য আলাদা, লেখা ও ভুল ধরা খুব কঠিন।'] },
  { id: '2GL', name: ['Assembly language', 'অ্যাসেম্বলি ভাষা'], level: 20, code: 'MOV AL, 100   ; balance\nADD AL, 50    ; received',
    tr: ['Assembler', 'অ্যাসেম্বলার'], langs: 'x86 / ARM assembly',
    pro: ['Short words (mnemonics) like MOV, ADD instead of bits; still very fast.', 'বিটের বদলে MOV, ADD এর মতো ছোট শব্দ (নেমোনিক); এখনো খুব দ্রুত।'],
    con: ['Still tied to one CPU; long programs for small jobs.', 'এখনো নির্দিষ্ট CPU নির্ভর; ছোট কাজেও লম্বা প্রোগ্রাম।'] },
  { id: '3GL', name: ['High-level language', 'উচ্চস্তরের ভাষা'], level: 60, code: 'balance = 100\nbalance = balance + 50\nprint(balance)',
    tr: ['Compiler or interpreter', 'কম্পাইলার বা ইন্টারপ্রেটার'], langs: 'C, C++, Java, Python',
    pro: ['English-like, runs on any computer (portable), easy to fix.', 'ইংরেজির মতো, যেকোনো কম্পিউটারে চলে (পোর্টেবল), সহজে ঠিক করা যায়।'],
    con: ['Must be translated first; a little slower than machine code.', 'আগে অনুবাদ করতে হয়; মেশিন কোডের চেয়ে একটু ধীর।'] },
  { id: '4GL', name: ['Very high-level (4GL)', 'অতি উচ্চস্তরের ভাষা (4GL)'], level: 80, code: "SELECT SUM(amount) FROM bkash\nWHERE number = '01711000000';",
    tr: ['Built into the software (DBMS)', 'সফটওয়্যারের (DBMS) ভেতরেই'], langs: 'SQL, MATLAB, report generators',
    pro: ['Say WHAT you want, not HOW. Very few lines.', 'কী চাও সেটা বলো, কীভাবে নয়। খুব কম লাইন।'],
    con: ['Made for one kind of job (databases, reports).', 'নির্দিষ্ট ধরনের কাজের (ডেটাবেজ, রিপোর্ট) জন্য তৈরি।'] },
  { id: '5GL', name: ['Natural language (5GL)', 'স্বাভাবিক ভাষা (5GL)'], level: 95, code: '“Add 50 taka to my balance\n and tell me the total.”',
    tr: ['AI / logic engine', 'AI / লজিক ইঞ্জিন'], langs: 'Prolog, Mercury, AI assistants',
    pro: ['Closest to human language; used in AI and expert systems.', 'মানুষের ভাষার সবচেয়ে কাছে; AI ও এক্সপার্ট সিস্টেমে ব্যবহৃত।'],
    con: ['Needs a lot of computing power; results can be unclear.', 'অনেক কম্পিউটিং শক্তি লাগে; ফল অস্পষ্ট হতে পারে।'] }
]

function Ladder() {
  const t = useT()
  const [k, setK] = useState(2)
  const g = GENS[k]
  return (
    <div className="tool">
      <div className="tool-h">{t('One job, five generations: add 50 Tk to a 100 Tk balance', 'একই কাজ, পাঁচ প্রজন্ম: ১০০ টাকা ব্যালেন্সে ৫০ টাকা যোগ')}</div>
      <div className="pills">{GENS.map((x, i) => <button key={x.id} aria-pressed={i === k} onClick={() => setK(i)}>{x.id}</button>)}</div>
      <h3>{t(g.name[0], g.name[1])}</h3>
      <div className="c5-scale"><span>💻 {t('Machine', 'মেশিন')}</span><div className="bar"><i style={{ width: `${g.level}%` }} /></div><span>{t('Human', 'মানুষ')} 🧑</span></div>
      <pre className="c5-code">{g.code}</pre>
      <div className="c5-kv">
        <div><b>{t('Level', 'স্তর')}</b>{k < 2 ? t('Low-level', 'নিম্নস্তরের') : t('High-level', 'উচ্চস্তরের')}</div>
        <div><b>{t('Translator', 'অনুবাদক')}</b>{t(g.tr[0], g.tr[1])}</div>
        <div><b>{t('Examples', 'উদাহরণ')}</b>{g.langs}</div>
        <div><b>👍</b>{t(g.pro[0], g.pro[1])}</div>
        <div><b>👎</b>{t(g.con[0], g.con[1])}</div>
      </div>
    </div>
  )
}

const PROG = [
  'print("Name: Rahim")',
  'print("GPA:", 5.0)',
  'print("College: Notre Dame")',
  'prnt("Board: Dhaka")',
  'print("Result published")'
]
const BAD = 3

/** Interpreter vs compiler on a 5-line program with a typo on line 4 */
function Translator() {
  const t = useT()
  const [fixed, setFixed] = useState(false)
  const [mode, setMode] = useState<'int' | 'comp' | null>(null)
  const [step, setStep] = useState(0)
  const lines = PROG.map((l, i) => i === BAD && fixed ? l.replace('prnt', 'print') : l)
  const out = (l: string) => l.replace(/^print\((.*)\)$/, '$1').replace(/"/g, '').replace(/, /, ' ')
  const hasErr = !fixed
  const start = (m: 'int' | 'comp') => { setMode(m); setStep(m === 'int' ? 1 : 0) }
  const reset = () => { setMode(null); setStep(0) }
  const intStop = hasErr ? BAD + 1 : PROG.length
  let state: ('ok' | 'bad' | 'skip' | '')[] = lines.map(() => '')
  let con: { c: string; s: string }[] = []
  if (mode === 'int') {
    state = lines.map((_, i) => i < Math.min(step, intStop) ? (hasErr && i === BAD ? 'bad' : 'ok') : '')
    for (let i = 0; i < Math.min(step, intStop); i++) con.push(hasErr && i === BAD ? { c: 'bad', s: t(`Line ${i + 1}: NameError: prnt is not defined. Stopped.`, `লাইন ${bd(i + 1)}: NameError: prnt নামে কিছু নেই। থেমে গেল।`) } : { c: '', s: out(lines[i]) })
  } else if (mode === 'comp') {
    state = lines.map((_, i) => hasErr ? (i === BAD ? 'bad' : 'skip') : 'ok')
    con = hasErr
      ? [{ c: 'bad', s: t('Checked all 5 lines. Error on line 4: prnt is not defined.\nNo program file was made. Nothing ran.', 'পাঁচটি লাইনই পরীক্ষা করা হলো। লাইন ৪ এ ভুল: prnt নামে কিছু নেই।\nকোনো প্রোগ্রাম ফাইল তৈরি হয়নি। কিছুই চলেনি।') }]
      : [{ c: 'ok', s: t('Whole program translated → result.exe (machine code). Running it:', 'পুরো প্রোগ্রাম অনূদিত → result.exe (মেশিন কোড)। এখন চলছে:') }, ...lines.map(l => ({ c: '', s: out(l) }))]
  }
  const intDone = mode === 'int' && step >= intStop
  return (
    <div className="tool">
      <div className="tool-h">{t('Translator lab: the board result printer has a typo on line 4', 'অনুবাদক ল্যাব: বোর্ডের ফলাফল প্রিন্টারের লাইন ৪ এ বানান ভুল')}</div>
      <ol className="c5-lines">
        {lines.map((l, i) => <li key={i} className={state[i]}><i>{i + 1}</i><span>{l}</span>
          {state[i] && <em>{state[i] === 'ok' ? '✓' : state[i] === 'bad' ? '✗' : t('not run', 'চলেনি')}</em>}</li>)}
      </ol>
      <div className="c5-row">
        <button className="btn" onClick={() => start('int')}>{t('Run with interpreter', 'ইন্টারপ্রেটার দিয়ে চালাও')}</button>
        <button className="btn" onClick={() => start('comp')}>{t('Compile, then run', 'কম্পাইল করে চালাও')}</button>
        {mode === 'int' && !intDone && <button className="btn ghost" onClick={() => setStep(step + 1)}>{t('Next line', 'পরের লাইন')} →</button>}
        <label className="c5-chk"><input type="checkbox" checked={fixed} onChange={e => { setFixed(e.target.checked); reset() }} />{t('Fix the typo (prnt → print)', 'বানান ঠিক করো (prnt → print)')}</label>
      </div>
      <div className="c5-con" aria-live="polite">
        {!mode ? <span className="arrow">{t('Choose a translator.', 'একটি অনুবাদক বেছে নাও।')}</span> : con.map((x, i) => <div key={i} className={x.c}>{x.s}</div>)}
      </div>
      {mode && <p className="note">{mode === 'int'
        ? t('The interpreter translates and runs one line at a time, so lines 1–3 already printed before it met the error.', 'ইন্টারপ্রেটার একবারে একটি লাইন অনুবাদ করে চালায়, তাই ভুলের আগেই লাইন ১–৩ এর আউটপুট এসে গেছে।')
        : t('The compiler translates the whole program first. One error anywhere means no program at all.', 'কম্পাইলার আগে পুরো প্রোগ্রাম অনুবাদ করে। কোথাও একটি ভুল থাকলেই কোনো প্রোগ্রাম তৈরি হয় না।')}</p>}
    </div>
  )
}

export default function Concepts() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">A <b>program</b> is a set of step-by-step instructions that tells a computer what to do, just like a recipe tells you how to make cha. Writing those instructions is <b>programming</b>, and the language we write them in is a <b>programming language</b>. The bKash app, the board result website and the metro rail ticket machine are all programs.</p>}
         bn={<p className="lede"><b>প্রোগ্রাম</b> হলো ধাপে ধাপে লেখা নির্দেশনার সমষ্টি, যা কম্পিউটারকে বলে কী করতে হবে, ঠিক যেমন রেসিপি বলে কীভাবে চা বানাতে হয়। এই নির্দেশনা লেখাকে বলে <b>প্রোগ্রামিং</b>, আর যে ভাষায় লেখা হয় তা <b>প্রোগ্রামিং ভাষা</b>। বিকাশ অ্যাপ, বোর্ডের ফলাফলের ওয়েবসাইট, মেট্রোরেলের টিকিট মেশিন, সবই প্রোগ্রাম।</p>} />

      <h2>{t('Generations of programming languages', 'প্রোগ্রামিং ভাষার প্রজন্ম')}</h2>
      <T en={<p>A computer only understands 0 and 1. Over time people made languages that are closer and closer to human language. <b>Low-level</b> languages (machine, assembly) are close to the hardware; <b>high-level</b> languages are close to people.</p>}
         bn={<p>কম্পিউটার শুধু ০ আর ১ বোঝে। সময়ের সাথে মানুষ এমন ভাষা তৈরি করেছে যা ক্রমে মানুষের ভাষার কাছাকাছি। <b>নিম্নস্তরের</b> ভাষা (মেশিন, অ্যাসেম্বলি) হার্ডওয়্যারের কাছাকাছি; <b>উচ্চস্তরের</b> ভাষা মানুষের কাছাকাছি।</p>} />
      <Ladder />

      <h2>{t('Translators: assembler, compiler, interpreter', 'অনুবাদক: অ্যাসেম্বলার, কম্পাইলার, ইন্টারপ্রেটার')}</h2>
      <T en={<p>Code written in any language other than machine language must be translated into machine code. The program you write is the <b>source code</b>; the translated result is the <b>object code</b>. An <b>assembler</b> translates assembly. A <b>compiler</b> translates the whole program at once. An <b>interpreter</b> translates and runs it line by line.</p>}
         bn={<p>মেশিন ভাষা ছাড়া অন্য যেকোনো ভাষার কোডকে মেশিন কোডে অনুবাদ করতে হয়। তুমি যে প্রোগ্রাম লেখো তা <b>সোর্স কোড</b>; অনুবাদের ফল <b>অবজেক্ট কোড</b>। <b>অ্যাসেম্বলার</b> অ্যাসেম্বলি অনুবাদ করে। <b>কম্পাইলার</b> পুরো প্রোগ্রাম একবারে অনুবাদ করে। <b>ইন্টারপ্রেটার</b> লাইন বাই লাইন অনুবাদ করে চালায়।</p>} />
      <Translator />
      <div className="tscroll">
        <table className="t left">
          <thead><tr><th></th><th>{t('Compiler', 'কম্পাইলার')}</th><th>{t('Interpreter', 'ইন্টারপ্রেটার')}</th></tr></thead>
          <tbody>
            <tr><th>{t('Translates', 'অনুবাদ করে')}</th><td>{t('the whole program at once', 'পুরো প্রোগ্রাম একবারে')}</td><td>{t('one line at a time', 'একবারে এক লাইন')}</td></tr>
            <tr><th>{t('Errors', 'ভুল')}</th><td>{t('lists all errors after checking everything', 'সব পরীক্ষা করে সব ভুলের তালিকা দেয়')}</td><td>{t('stops at the first error', 'প্রথম ভুলেই থেমে যায়')}</td></tr>
            <tr><th>{t('Speed of running', 'চালানোর গতি')}</th><td>{t('faster (already translated)', 'দ্রুত (আগেই অনূদিত)')}</td><td>{t('slower (translates every time)', 'ধীর (প্রতিবার অনুবাদ করে)')}</td></tr>
            <tr><th>{t('Object file', 'অবজেক্ট ফাইল')}</th><td>{t('yes (e.g. .exe)', 'হয় (যেমন .exe)')}</td><td>{t('no', 'হয় না')}</td></tr>
            <tr><th>{t('Languages', 'ভাষা')}</th><td>C, C++</td><td>Python, JavaScript</td></tr>
          </tbody>
        </table>
      </div>
      <SortGame bins={[['Compiler', 'কম্পাইলার'], ['Interpreter', 'ইন্টারপ্রেটার'], ['Assembler', 'অ্যাসেম্বলার']]} items={[
        { t: ['Translates MOV and ADD into 0s and 1s', 'MOV ও ADD কে ০ ও ১ এ রূপান্তর করে'], bin: 2, why: ['Those are assembly mnemonics.', 'এগুলো অ্যাসেম্বলি নেমোনিক।'] },
        { t: ['Makes result.exe from a C program', 'C প্রোগ্রাম থেকে result.exe তৈরি করে'], bin: 0, why: ['Whole program → object file.', 'পুরো প্রোগ্রাম → অবজেক্ট ফাইল।'] },
        { t: ['Python prints lines 1–3, then stops at an error on line 4', 'পাইথন লাইন ১–৩ প্রিন্ট করে লাইন ৪ এর ভুলে থামে'], bin: 1, why: ['Line by line.', 'লাইন বাই লাইন।'] },
        { t: ['Shows every error only after reading the whole program', 'পুরো প্রোগ্রাম পড়ার পরেই সব ভুল দেখায়'], bin: 0, why: ['It checks everything first.', 'আগে সব পরীক্ষা করে।'] },
        { t: ['Needs the source code every time the program runs', 'প্রতিবার চালাতে সোর্স কোড লাগে'], bin: 1, why: ['No translated file is kept.', 'অনূদিত ফাইল রাখা হয় না।'] },
        { t: ['Works only for low-level code', 'শুধু নিম্নস্তরের কোডের জন্য'], bin: 2, why: ['Assembly is a low-level language.', 'অ্যাসেম্বলি নিম্নস্তরের ভাষা।'] }
      ]} />

      <h2>{t('Ways of programming', 'প্রোগ্রামিংয়ের ধরন')}</h2>
      <Flips items={[
        { icon: '🧱', t: ['Structured programming', 'স্ট্রাকচার্ড প্রোগ্রামিং'], d: ['Uses only three building blocks: sequence, selection (if) and loop. The big job is split top-down into smaller modules. Easy to read and test. Example: C, Pascal.', 'শুধু তিনটি ভিত্তি ব্যবহার করে: ক্রম (সিকোয়েন্স), নির্বাচন (if) ও লুপ। বড় কাজকে উপর থেকে নিচে ছোট মডিউলে ভাগ করা হয়। পড়া ও পরীক্ষা করা সহজ। উদাহরণ: C, Pascal।'] },
        { icon: '📋', t: ['Procedural programming', 'প্রসিডিউরাল প্রোগ্রামিং'], d: ['The program is a list of procedures (functions) called one after another, like calculate_gpa() then print_marksheet(). Data and functions are kept apart.', 'প্রোগ্রাম হলো একের পর এক ডাকা প্রসিডিউরের (ফাংশন) তালিকা, যেমন calculate_gpa() তারপর print_marksheet()। ডেটা ও ফাংশন আলাদা থাকে।'] },
        { icon: '🧩', t: ['Object-oriented programming (OOP)', 'অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং (OOP)'], d: ['Data and the functions that use it are packed together as objects. A bKash account object holds its balance and knows how to send_money() and cash_out(). Example: Java, C++, Python.', 'ডেটা ও তার ফাংশন একসাথে অবজেক্ট হিসেবে থাকে। একটি বিকাশ অ্যাকাউন্ট অবজেক্টে ব্যালেন্স থাকে এবং সে send_money() ও cash_out() করতে জানে। উদাহরণ: Java, C++, Python।'] },
        { icon: '🖱️', t: ['Visual / event-driven', 'ভিজ্যুয়াল / ইভেন্ট-ড্রিভেন'], d: ['Code runs when something happens: a button tap, a key press. Every mobile app works like this. Scratch lets you program with blocks.', 'কিছু ঘটলে কোড চলে: বাটনে চাপ, কি চাপা। প্রতিটি মোবাইল অ্যাপ এভাবে কাজ করে। Scratch দিয়ে ব্লক জুড়ে প্রোগ্রাম করা যায়।'] }
      ]} />
      <h3>{t('OOP with a bKash account', 'বিকাশ অ্যাকাউন্ট দিয়ে OOP')}</h3>
      <Flips items={[
        { icon: '📐', t: ['Class', 'ক্লাস'], d: ['The design or blueprint: every account has a number, a balance and a PIN.', 'নকশা বা ব্লুপ্রিন্ট: প্রতিটি অ্যাকাউন্টে থাকে নম্বর, ব্যালেন্স ও PIN।'] },
        { icon: '👤', t: ['Object', 'অবজেক্ট'], d: ["One real account made from the class: Rahim's 01711…, balance 2,500 Tk.", 'ক্লাস থেকে তৈরি একটি আসল অ্যাকাউন্ট: রহিমের 01711…, ব্যালেন্স ২,৫০০ টাকা।'] },
        { icon: '🔒', t: ['Encapsulation', 'এনক্যাপসুলেশন'], d: ['The balance is hidden. It changes only through send_money() or cash_out() with the PIN.', 'ব্যালেন্স লুকানো থাকে। শুধু PIN দিয়ে send_money() বা cash_out() এর মাধ্যমেই বদলায়।'] },
        { icon: '👪', t: ['Inheritance', 'ইনহেরিটেন্স'], d: ['A merchant account inherits everything from a normal account and adds new things, like receiving payments.', 'মার্চেন্ট অ্যাকাউন্ট সাধারণ অ্যাকাউন্টের সব কিছু পায় এবং নতুন কিছু যোগ করে, যেমন পেমেন্ট গ্রহণ।'] },
        { icon: '🎭', t: ['Polymorphism', 'পলিমরফিজম'], d: ['One command, pay(), works differently for bKash, Nagad or a bank card.', 'একই কমান্ড pay(), বিকাশ, নগদ বা ব্যাংক কার্ডে ভিন্নভাবে কাজ করে।'] }
      ]} />

      <h2>{t('Steps of making a program', 'প্রোগ্রাম তৈরির ধাপ')}</h2>
      <T en={<p>Say your college wants an app that calculates GPA. A programmer goes through these steps. The plan (step 2) is drawn with a <b>program design model</b>: an <b>algorithm</b>, a <b>flowchart</b> or <b>pseudocode</b>, which come in the next lessons.</p>}
         bn={<p>ধরো তোমার কলেজ GPA হিসাবের একটি অ্যাপ চায়। একজন প্রোগ্রামার এই ধাপগুলো পার হন। পরিকল্পনা (ধাপ ২) আঁকা হয় <b>প্রোগ্রাম ডিজাইন মডেল</b> দিয়ে: <b>অ্যালগরিদম</b>, <b>ফ্লোচার্ট</b> বা <b>সুডোকোড</b>, যা পরের পাঠগুলোতে আছে।</p>} />
      <div className="stepsl">
        {([
          ['Understand the problem: input = marks, output = GPA.', 'সমস্যা বোঝা: ইনপুট = নম্বর, আউটপুট = GPA।'],
          ['Design: write the algorithm or draw the flowchart.', 'ডিজাইন: অ্যালগরিদম লেখা বা ফ্লোচার্ট আঁকা।'],
          ['Code it in a language such as Python.', 'পাইথনের মতো কোনো ভাষায় কোড লেখা।'],
          ['Test and debug with real mark sheets.', 'আসল মার্কশিট দিয়ে পরীক্ষা ও ভুল সংশোধন (ডিবাগ)।'],
          ['Document: how to use it, how it works.', 'ডকুমেন্টেশন: কীভাবে ব্যবহার করতে হয়, কীভাবে কাজ করে।'],
          ['Maintain: update when the grading rule changes.', 'রক্ষণাবেক্ষণ: গ্রেডিং নিয়ম বদলালে হালনাগাদ।']
        ] as L2[]).map((s, i) => <div key={i}><span>{t(String(i + 1), bd(i + 1))}</span>{t(s[0], s[1])}</div>)}
      </div>
    </>
  )
}
