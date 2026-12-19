import { useState, type ReactNode } from 'react'
import { useT } from '../lib/i18n'
import { bd, McqQuiz, type MCQ } from '../ict/kit'
import { PyLab } from './PyLab'
import './e.css'

const o = (en: string, bn = en): [string, string] => [en, bn]

const BANK: MCQ[] = [
  { q: ['Machine language is written using…', 'মেশিন ভাষা লেখা হয়…'], o: [o('0 and 1', '০ ও ১ দিয়ে'), o('English words', 'ইংরেজি শব্দ দিয়ে'), o('Mnemonics like ADD', 'ADD এর মতো নেমোনিক দিয়ে'), o('Flowchart symbols', 'ফ্লোচার্ট প্রতীক দিয়ে')], a: 0, why: ['The only language the CPU understands directly.', 'CPU সরাসরি শুধু এই ভাষাই বোঝে।'] },
  { q: ['Which translator converts the whole program at once?', 'কোন অনুবাদক পুরো প্রোগ্রাম একবারে অনুবাদ করে?'], o: [o('Interpreter', 'ইন্টারপ্রেটার'), o('Compiler', 'কম্পাইলার'), o('Assembler', 'অ্যাসেম্বলার'), o('Editor', 'এডিটর')], a: 1, why: ['It makes a complete machine-code file first.', 'এটি আগে সম্পূর্ণ মেশিন কোড ফাইল তৈরি করে।'] },
  { q: ['Which translator runs a program line by line?', 'কোন অনুবাদক লাইন ধরে ধরে প্রোগ্রাম চালায়?'], o: [o('Compiler', 'কম্পাইলার'), o('Assembler', 'অ্যাসেম্বলার'), o('Interpreter', 'ইন্টারপ্রেটার'), o('Linker', 'লিংকার')], a: 2, why: ['It stops at the first line with an error.', 'প্রথম ভুল লাইনেই থেমে যায়।'] },
  { q: ['An assembler converts…', 'অ্যাসেম্বলার রূপান্তর করে…'], o: [o('Assembly language to machine code', 'অ্যাসেম্বলি ভাষা থেকে মেশিন কোডে'), o('Python to C', 'পাইথন থেকে C তে'), o('Machine code to Python', 'মেশিন কোড থেকে পাইথনে'), o('Flowchart to algorithm', 'ফ্লোচার্ট থেকে অ্যালগরিদমে')], a: 0, why: ['Mnemonics become 0s and 1s.', 'নেমোনিক ০ ও ১ এ পরিণত হয়।'] },
  { q: ['Python is a…', 'পাইথন হলো…'], o: [o('low-level compiled language', 'নিম্নস্তরের কম্পাইলড ভাষা'), o('high-level interpreted language', 'উচ্চস্তরের ইন্টারপ্রেটেড ভাষা'), o('machine language', 'মেশিন ভাষা'), o('assembly language', 'অ্যাসেম্বলি ভাষা')], a: 1, why: ['English-like and run by an interpreter.', 'ইংরেজির মতো এবং ইন্টারপ্রেটার দিয়ে চলে।'] },
  { q: ['Which paradigm builds programs from classes and objects?', 'কোন পদ্ধতিতে ক্লাস ও অবজেক্ট দিয়ে প্রোগ্রাম তৈরি হয়?'], o: [o('Structured', 'স্ট্রাকচার্ড'), o('Object-oriented', 'অবজেক্ট ওরিয়েন্টেড'), o('Machine', 'মেশিন'), o('Visual', 'ভিজ্যুয়াল')], a: 1, why: ['An object keeps its data and functions together.', 'অবজেক্ট তার ডেটা ও ফাংশন একসাথে রাখে।'] },
  { q: ['Breaking a big problem into small parts is called…', 'বড় সমস্যাকে ছোট অংশে ভাগ করাকে বলে…'], o: [o('Abstraction', 'অ্যাবস্ট্রাকশন'), o('Decomposition', 'ডিকম্পোজিশন'), o('Compilation', 'কম্পাইলেশন'), o('Iteration', 'ইটারেশন')], a: 1, why: ['A pillar of computational thinking.', 'কম্পিউটেশনাল থিংকিংয়ের একটি স্তম্ভ।'] },
  { q: ['IPO stands for…', 'IPO এর পূর্ণরূপ…'], o: [o('Input, Process, Output'), o('Internet Protocol Order'), o('Index, Pointer, Object'), o('Input, Print, Open')], a: 0, why: ['Every program takes input, processes it and gives output.', 'প্রতিটি প্রোগ্রাম ইনপুট নেয়, প্রসেস করে, আউটপুট দেয়।'] },
  { q: ['A step-by-step solution written in plain language is…', 'সাধারণ ভাষায় লেখা ধাপে ধাপে সমাধান হলো…'], o: [o('Algorithm', 'অ্যালগরিদম'), o('Flowchart', 'ফ্লোচার্ট'), o('Compiler', 'কম্পাইলার'), o('Variable', 'ভেরিয়েবল')], a: 0, why: ['A flowchart shows the same steps as a picture.', 'ফ্লোচার্ট একই ধাপগুলো ছবিতে দেখায়।'] },
  { q: ['The flowchart symbol for a decision is…', 'ফ্লোচার্টে সিদ্ধান্তের প্রতীক…'], o: [o('Rectangle', 'আয়তক্ষেত্র'), o('Diamond', 'রম্বস'), o('Oval', 'ডিম্বাকৃতি'), o('Parallelogram', 'সামান্তরিক')], a: 1, why: ['It has a Yes and a No exit.', 'এর হ্যাঁ ও না দুটি পথ থাকে।'] },
  { q: ['Input and output in a flowchart use a…', 'ফ্লোচার্টে ইনপুট ও আউটপুটের প্রতীক…'], o: [o('Parallelogram', 'সামান্তরিক'), o('Diamond', 'রম্বস'), o('Circle', 'বৃত্ত'), o('Rectangle', 'আয়তক্ষেত্র')], a: 0, why: ['A slanted box.', 'হেলানো বাক্স।'] },
  { q: ['Start and End in a flowchart use a…', 'ফ্লোচার্টে শুরু ও শেষের প্রতীক…'], o: [o('Oval (terminal)', 'ডিম্বাকৃতি (টার্মিনাল)'), o('Diamond', 'রম্বস'), o('Rectangle', 'আয়তক্ষেত্র'), o('Arrow', 'তীর')], a: 0, why: ['Rounded ends.', 'গোলাকার প্রান্ত।'] },
  { q: ['A trace table is used to…', 'ট্রেস টেবিল ব্যবহার করা হয়…'], o: [o('follow variable values step by step', 'ধাপে ধাপে ভেরিয়েবলের মান অনুসরণ করতে'), o('draw a flowchart', 'ফ্লোচার্ট আঁকতে'), o('install Python', 'পাইথন ইনস্টল করতে'), o('store files', 'ফাইল সংরক্ষণ করতে')], a: 0, why: ['It helps find logic errors by hand.', 'হাতে-কলমে লজিকের ভুল ধরতে সাহায্য করে।'] },
  { q: ['type(4.5) is…', 'type(4.5) হলো…'], o: [o('int'), o('float'), o('str'), o('bool')], a: 1, why: ['It has a decimal point.', 'এতে দশমিক বিন্দু আছে।'] },
  { q: ['input() always returns a…', 'input() সবসময় ফেরত দেয়…'], o: [o('int'), o('float'), o('str'), o('list')], a: 2, why: ['Convert with int() or float() for maths.', 'হিসাবের জন্য int() বা float() দিয়ে রূপান্তর করতে হয়।'] },
  { q: ['Which is NOT a valid variable name?', 'কোনটি সঠিক ভেরিয়েবল নাম নয়?'], o: [o('gpa_5'), o('_total'), o('2gpa'), o('Gpa')], a: 2, why: ['A name cannot start with a digit.', 'নাম অঙ্ক দিয়ে শুরু হতে পারে না।'] },
  { q: ['17 // 5 gives…', '17 // 5 এর মান…'], o: [o('3.4', '৩.৪'), o('3', '৩'), o('2', '২'), o('4', '৪')], a: 1, why: ['// is floor (whole-number) division.', '// হলো পূর্ণসংখ্যা ভাগ।'] },
  { q: ['17 % 5 gives…', '17 % 5 এর মান…'], o: [o('2', '২'), o('3', '৩'), o('3.4', '৩.৪'), o('0', '০')], a: 0, why: ['% gives the remainder.', '% ভাগশেষ দেয়।'] },
  { q: ['2 ** 3 gives…', '2 ** 3 এর মান…'], o: [o('6', '৬'), o('8', '৮'), o('5', '৫'), o('9', '৯')], a: 1, why: ['** is power: 2×2×2.', '** হলো ঘাত: ২×২×২।'] },
  { q: ['int("12") + 3 gives…', 'int("12") + 3 এর মান…'], o: [o('"123"'), o('15', '১৫'), o('TypeError'), o('"15"')], a: 1, why: ['The text "12" is converted to the number 12 first.', 'টেক্সট "12" আগে সংখ্যা ১২ তে রূপান্তরিত হয়।'] },
  { q: ['An if line in Python must end with…', 'পাইথনে if লাইনের শেষে অবশ্যই থাকবে…'], o: [o(';'), o(':'), o('{'), o('.')], a: 1, why: ['Then the next lines are indented.', 'তারপর পরের লাইনগুলো ইনডেন্ট করা হয়।'] },
  { q: ['range(1, 5) produces…', 'range(1, 5) তৈরি করে…'], o: [o('1, 2, 3, 4, 5'), o('1, 2, 3, 4'), o('0, 1, 2, 3, 4'), o('2, 3, 4, 5')], a: 1, why: ['The stop value is not included.', 'stop মানটি অন্তর্ভুক্ত নয়।'] },
  { q: ['break inside a loop…', 'লুপের ভেতরে break…'], o: [o('ends the loop at once', 'সাথে সাথে লুপ শেষ করে'), o('skips to the next round', 'পরের ঘূর্ণনে চলে যায়'), o('restarts the loop', 'লুপ আবার শুরু করে'), o('does nothing', 'কিছুই করে না')], a: 0, why: ['continue is the one that skips a round.', 'continue একটি ঘূর্ণন বাদ দেয়।'] },
  { q: ['The index of the first item in a list is…', 'লিস্টের প্রথম উপাদানের ইনডেক্স…'], o: [o('1', '১'), o('0', '০'), o('-1', '−১'), o('None')], a: 1, why: ['Counting starts at 0; −1 is the last item.', 'গণনা ০ থেকে শুরু; −১ হলো শেষেরটি।'] },
  { q: ['s = "Dhaka". What is s[-1]?', 's = "Dhaka" হলে s[-1] কী?'], o: [o('"D"'), o('"a"'), o('"k"'), o('Error')], a: 1, why: ['Negative indexes count from the end.', 'ঋণাত্মক ইনডেক্স শেষ থেকে গোনে।'] },
  { q: ['Which data structure cannot be changed after it is made?', 'কোন ডেটা স্ট্রাকচার তৈরির পর বদলানো যায় না?'], o: [o('list', 'লিস্ট'), o('dict', 'ডিকশনারি'), o('tuple', 'টাপল'), o('set', 'সেট')], a: 2, why: ['A tuple is immutable.', 'টাপল অপরিবর্তনীয়।'] },
  { q: ['Roll number → name is best stored in a…', 'রোল নম্বর → নাম সংরক্ষণের জন্য সেরা…'], o: [o('dictionary', 'ডিকশনারি'), o('tuple', 'টাপল'), o('set', 'সেট'), o('string', 'স্ট্রিং')], a: 0, why: ['Key → value lookup.', 'কি → মান খোঁজা।'] },
  { q: ['len({"A+", "B+", "A+"}) is…', 'len({"A+", "B+", "A+"}) এর মান…'], o: [o('3', '৩'), o('2', '২'), o('1', '১'), o('Error')], a: 1, why: ['A set keeps each value only once.', 'সেট প্রতিটি মান একবারই রাখে।'] },
  { q: ['A function sends a value back to its caller with…', 'ফাংশন কলকারীর কাছে মান ফেরত পাঠায়…'], o: [o('print'), o('return'), o('input'), o('def')], a: 1, why: ['Without return it gives back None.', 'return না থাকলে None ফেরত দেয়।'] },
  { q: ['A variable created inside a function is…', 'ফাংশনের ভেতরে তৈরি ভেরিয়েবল হলো…'], o: [o('global', 'গ্লোবাল'), o('local', 'লোকাল'), o('constant', 'ধ্রুবক'), o('a parameter always', 'সবসময় প্যারামিটার')], a: 1, why: ['It disappears when the function ends.', 'ফাংশন শেষ হলে মুছে যায়।'] },
  { q: ['Which file mode erases the old content?', 'কোন ফাইল মোড পুরোনো লেখা মুছে ফেলে?'], o: [o('"r"'), o('"a"'), o('"w"'), o('"x"')], a: 2, why: ['"a" keeps it and adds to the end.', '"a" পুরোনোটা রেখে শেষে যোগ করে।'] },
  { q: ['Why are files needed?', 'ফাইল কেন দরকার?'], o: [o('Variables are lost when the program ends', 'প্রোগ্রাম শেষ হলে ভেরিয়েবল মুছে যায়'), o('Files are faster than RAM', 'ফাইল RAM এর চেয়ে দ্রুত'), o('Python cannot print without them', 'ফাইল ছাড়া পাইথন প্রিন্ট করতে পারে না'), o('To write comments', 'কমেন্ট লেখার জন্য')], a: 0, why: ['Files keep data on storage permanently.', 'ফাইল স্টোরেজে স্থায়ীভাবে ডেটা রাখে।'] },
  { q: ['for i in range(3): print(i) prints…', 'for i in range(3): print(i) প্রিন্ট করে…'], o: [o('1 2 3'), o('0 1 2'), o('0 1 2 3'), o('3')], a: 1, why: ['range(3) starts at 0 and stops before 3.', 'range(3) ০ থেকে শুরু হয়ে ৩ এর আগে থামে।'] }
]

function Reveal({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rv">
      <button className="btn small ghost" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '▾' : '▸'} {label}</button>
      {open && <div className="rv-body">{children}</div>}
    </div>
  )
}

/** Simple flowchart: o = oval, io = parallelogram, p = process, d = decision */
function Flow({ steps }: { steps: [('o' | 'io' | 'p' | 'd'), string][] }) {
  return (
    <div className="fc">
      {steps.map(([k, s], i) => <div key={i} style={{ display: 'contents' }}>
        {i > 0 && <em />}
        <span className={k}>{k === 'io' ? <i>{s}</i> : s}</span>
      </div>)}
    </div>
  )
}

export default function Practice() {
  const t = useT()
  return (
    <>
      <p className="lede">{t(`${BANK.length} exam-style questions from the whole chapter, in random order. Every answer comes with a reason.`, `পুরো অধ্যায় থেকে ${bd(BANK.length)}টি পরীক্ষার মতো প্রশ্ন, এলোমেলো ক্রমে। প্রতিটি উত্তরের সাথে ব্যাখ্যা আছে।`)}</p>
      <McqQuiz bank={BANK} id="python" />

      <h2>{t('Additional practice: algorithm, flowchart, code, trace table', 'অতিরিক্ত অনুশীলন: অ্যালগরিদম, ফ্লোচার্ট, কোড, ট্রেস টেবিল')}</h2>
      <p>{t('Do each problem the board way: write the algorithm, draw the flowchart, then code it. Turn on the trace table to check your logic. Compare with the model answers only after trying.', 'প্রতিটি সমস্যা বোর্ডের নিয়মে করো: অ্যালগরিদম লেখো, ফ্লোচার্ট আঁকো, তারপর কোড করো। লজিক যাচাই করতে ট্রেস টেবিল চালু করো। চেষ্টা করার পরেই নমুনা উত্তর মিলিয়ে দেখো।')}</p>

      <div className="prob">
        <h3>{t('Problem 1: sum of even numbers', 'সমস্যা ১: জোড় সংখ্যার যোগফল')}</h3>
        <p>{t('A teacher wants the sum of all even numbers from 1 to n. Read n and print the sum. For n = 10: 2 + 4 + 6 + 8 + 10 = 30.', 'একজন শিক্ষক ১ থেকে n পর্যন্ত সব জোড় সংখ্যার যোগফল চান। n পড়ে যোগফল প্রিন্ট করো। n = ১০ হলে: ২ + ৪ + ৬ + ৮ + ১০ = ৩০।')}</p>
        <Reveal label={t('Algorithm', 'অ্যালগরিদম')}>
          <ol>
            <li>{t('Start.', 'শুরু।')}</li><li>{t('Read n.', 'n পড়ো।')}</li><li>{t('sum = 0, i = 2.', 'sum = 0, i = 2।')}</li>
            <li>{t('If i > n, go to step 7.', 'যদি i > n হয়, ধাপ ৭ এ যাও।')}</li><li>{t('sum = sum + i.', 'sum = sum + i।')}</li>
            <li>{t('i = i + 2; go to step 4.', 'i = i + 2; ধাপ ৪ এ যাও।')}</li><li>{t('Print sum.', 'sum প্রিন্ট করো।')}</li><li>{t('Stop.', 'শেষ।')}</li>
          </ol>
        </Reveal>
        <Reveal label={t('Flowchart', 'ফ্লোচার্ট')}>
          <Flow steps={[['o', t('Start', 'শুরু')], ['io', t('Read n', 'n পড়ো')], ['p', 'sum = 0, i = 2'], ['d', t('i ≤ n ? (No → print)', 'i ≤ n ? (না → প্রিন্ট)')], ['p', 'sum = sum + i ; i = i + 2 (↺)'], ['io', t('Print sum', 'sum প্রিন্ট')], ['o', t('Stop', 'শেষ')]]} />
        </Reveal>
        <PyLab id="e-p1" height={160} trace stdin="10" starter={'n = int(input())\n# your code here\n'} tasks={[
          { en: 'For n = 10 print 30.', bn: 'n = ১০ হলে ৩০ প্রিন্ট করো।', ok: (r, c) => !r.error && r.prog.trim() === '30' && /for|while/.test(c) },
          { en: 'Change the input to 7: it should print 12.', bn: 'ইনপুট ৭ করো: ১২ প্রিন্ট হওয়া উচিত।', ok: (r, c) => !r.error && r.prog.trim() === '12' && /for|while/.test(c) }
        ]} />
        <Reveal label={t('Model code', 'নমুনা কোড')}>
          <pre className="code">{'n = int(input())\ntotal = 0\nfor i in range(2, n + 1, 2):\n    total = total + i\nprint(total)'}</pre>
        </Reveal>
      </div>

      <div className="prob">
        <h3>{t('Problem 2: top scorer of three batters', 'সমস্যা ২: তিন ব্যাটারের মধ্যে সর্বোচ্চ রান')}</h3>
        <p>{t('Tamim, Shakib and Mushfiq scored a, b and c runs. Print the highest score without using max().', 'তামিম, শাকিব ও মুশফিক যথাক্রমে a, b ও c রান করেছেন। max() ব্যবহার না করে সর্বোচ্চ রান প্রিন্ট করো।')}</p>
        <Reveal label={t('Algorithm', 'অ্যালগরিদম')}>
          <ol>
            <li>{t('Start. Read a, b, c.', 'শুরু। a, b, c পড়ো।')}</li><li>{t('big = a.', 'big = a।')}</li>
            <li>{t('If b > big then big = b.', 'যদি b > big হয় তবে big = b।')}</li><li>{t('If c > big then big = c.', 'যদি c > big হয় তবে big = c।')}</li>
            <li>{t('Print big. Stop.', 'big প্রিন্ট করো। শেষ।')}</li>
          </ol>
        </Reveal>
        <Reveal label={t('Flowchart', 'ফ্লোচার্ট')}>
          <Flow steps={[['o', t('Start', 'শুরু')], ['io', t('Read a, b, c', 'a, b, c পড়ো')], ['p', 'big = a'], ['d', t('b > big ? Yes → big = b', 'b > big ? হ্যাঁ → big = b')], ['d', t('c > big ? Yes → big = c', 'c > big ? হ্যাঁ → big = c')], ['io', t('Print big', 'big প্রিন্ট')], ['o', t('Stop', 'শেষ')]]} />
        </Reveal>
        <PyLab id="e-p2" height={170} trace stdin={'64\n87\n45'} starter={'a = int(input())   # Tamim\nb = int(input())   # Shakib\nc = int(input())   # Mushfiq\n# your code here\n'} tasks={[
          { en: 'Print 87 for 64, 87, 45 without max().', bn: '64, 87, 45 এর জন্য max() ছাড়া 87 প্রিন্ট করো।', ok: (r, c) => !r.error && r.prog.trim() === '87' && !c.includes('max(') && c.includes('if') },
          { en: 'Test the case where the last batter is highest (e.g. 30, 50, 112).', bn: 'শেষ ব্যাটার সর্বোচ্চ এমন ক্ষেত্র পরীক্ষা করো (যেমন 30, 50, 112)।', ok: (r, c) => { const n = (r.inp ?? []).map(Number); const last = Number(r.prog.trim().split(/\s+/).pop()); return !r.error && !c.includes('max(') && n.length >= 3 && n[2] > n[0] && n[2] > n[1] && last === n[2] } }
        ]} />
        <Reveal label={t('Model code', 'নমুনা কোড')}>
          <pre className="code">{'a = int(input())\nb = int(input())\nc = int(input())\nbig = a\nif b > big:\n    big = b\nif c > big:\n    big = c\nprint(big)'}</pre>
        </Reveal>
      </div>

      <div className="prob">
        <h3>{t('Problem 3: factorial', 'সমস্যা ৩: ফ্যাক্টোরিয়াল')}</h3>
        <p>{t('In how many orders can n students stand in a queue? The answer is n! = 1 × 2 × … × n. Read n and print n!. For n = 5 the answer is 120.', 'n জন শিক্ষার্থী কত রকম ক্রমে লাইনে দাঁড়াতে পারে? উত্তর n! = ১ × ২ × … × n। n পড়ে n! প্রিন্ট করো। n = ৫ হলে উত্তর ১২০।')}</p>
        <Reveal label={t('Algorithm', 'অ্যালগরিদম')}>
          <ol>
            <li>{t('Start. Read n.', 'শুরু। n পড়ো।')}</li><li>{t('fact = 1, i = 1.', 'fact = 1, i = 1।')}</li>
            <li>{t('While i ≤ n: fact = fact × i, i = i + 1.', 'যতক্ষণ i ≤ n: fact = fact × i, i = i + 1।')}</li><li>{t('Print fact. Stop.', 'fact প্রিন্ট করো। শেষ।')}</li>
          </ol>
        </Reveal>
        <PyLab id="e-p3" height={160} trace stdin="5" starter={'n = int(input())\n# your code here\n'} tasks={[
          { en: 'Print 120 for n = 5, using a loop. Turn on the trace table and check that fact goes 1, 2, 6, 24, 120.', bn: 'লুপ ব্যবহার করে n = ৫ এর জন্য ১২০ প্রিন্ট করো। ট্রেস টেবিল চালু করে দেখো fact এর মান ১, ২, ৬, ২৪, ১২০ হয় কি না।', ok: (r, c) => !r.error && r.prog.trim() === '120' && /for|while/.test(c) }
        ]} />
        <Reveal label={t('Model code and trace table', 'নমুনা কোড ও ট্রেস টেবিল')}>
          <pre className="code">{'n = int(input())\nfact = 1\nfor i in range(1, n + 1):\n    fact = fact * i\nprint(fact)'}</pre>
          <table className="t small">
            <thead><tr><th>i</th><th>fact</th></tr></thead>
            <tbody>{[[1, 1], [2, 2], [3, 6], [4, 24], [5, 120]].map(([i, f]) => <tr key={i}><td className="m">{i}</td><td className="m">{f}</td></tr>)}</tbody>
          </table>
        </Reveal>
      </div>
    </>
  )
}
