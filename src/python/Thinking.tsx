import { useState, type ReactNode } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, Flips, SortGame, type L2 } from '../ict/kit'
import './c.css'

type Node = { t: L2; c?: Node[] }

const CHA: Node = { t: ['Make a cup of milk cha', 'এক কাপ দুধ চা বানানো'], c: [
  { t: ['Boil water', 'পানি ফোটানো'], c: [{ t: ['Put water in the pot', 'পাতিলে পানি নেওয়া'] }, { t: ['Light the stove', 'চুলা জ্বালানো'] }, { t: ['Wait until it bubbles', 'বুদবুদ ওঠা পর্যন্ত অপেক্ষা'] }] },
  { t: ['Brew the tea', 'চা পাতা ভেজানো'], c: [{ t: ['Add tea leaves', 'চা পাতা দেওয়া'] }, { t: ['Boil 2 minutes', '২ মিনিট ফোটানো'] }] },
  { t: ['Mix', 'মেশানো'], c: [{ t: ['Add milk', 'দুধ দেওয়া'] }, { t: ['Add sugar', 'চিনি দেওয়া'] }, { t: ['Stir', 'নাড়া'] }] },
  { t: ['Serve', 'পরিবেশন'], c: [{ t: ['Strain into a cup', 'ছেঁকে কাপে ঢালা'] }] }
] }

const ADMIT: Node = { t: ['Online class XI admission system', 'অনলাইন একাদশ শ্রেণির ভর্তি ব্যবস্থা'], c: [
  { t: ['Apply', 'আবেদন'], c: [{ t: ['Enter SSC roll & board', 'SSC রোল ও বোর্ড দেওয়া'] }, { t: ['Choose colleges in order', 'পছন্দের কলেজ ক্রমানুসারে বাছাই'] }, { t: ['Pay the fee by bKash/Nagad', 'বিকাশ/নগদে ফি দেওয়া'] }] },
  { t: ['Select', 'নির্বাচন'], c: [{ t: ['Sort applicants by GPA', 'আবেদনকারীদের GPA অনুযায়ী সাজানো'] }, { t: ['Fill seats college by college', 'কলেজ ধরে ধরে আসন পূরণ'] }, { t: ['Break ties with total marks', 'সমান হলে মোট নম্বর দেখা'] }] },
  { t: ['Inform', 'জানানো'], c: [{ t: ['Publish the merit list', 'মেধাতালিকা প্রকাশ'] }, { t: ['Send SMS', 'SMS পাঠানো'] }] },
  { t: ['Confirm', 'নিশ্চিত করা'], c: [{ t: ['Student confirms the seat', 'শিক্ষার্থী আসন নিশ্চিত করে'] }, { t: ['College admits', 'কলেজ ভর্তি নেয়'] }] }
] }

function TreeNode({ n, open, toggle, path }: { n: Node; open: Set<string>; toggle: (p: string) => void; path: string }) {
  const t = useT()
  if (!n.c) return <li><span className="leaf">{t(n.t[0], n.t[1])}</span></li>
  const o = open.has(path)
  return (
    <li>
      <button className="par" aria-expanded={o} onClick={() => toggle(path)}>{o ? '▾' : '▸'} {t(n.t[0], n.t[1])}</button>
      {o && <ul className="c5-tree">{n.c.map((x, i) => <TreeNode key={i} n={x} open={open} toggle={toggle} path={path + '.' + i} />)}</ul>}
    </li>
  )
}

const leaves = (n: Node): number => n.c ? n.c.reduce((s, x) => s + leaves(x), 0) : 1

function Decompose() {
  const t = useT()
  const [which, setWhich] = useState(0)
  const [open, setOpen] = useState<Set<string>>(new Set(['r']))
  const root = which ? ADMIT : CHA
  const toggle = (p: string) => { const s = new Set(open); if (s.has(p)) s.delete(p); else s.add(p); setOpen(s) }
  const all = () => { const s = new Set<string>(); const go = (n: Node, p: string) => { if (n.c) { s.add(p); n.c.forEach((x, i) => go(x, p + '.' + i)) } }; go(root, 'r'); setOpen(s) }
  return (
    <div className="tool">
      <div className="tool-h">{t('Decomposition: break a big job into small jobs', 'ডিকম্পোজিশন: বড় কাজকে ছোট ছোট কাজে ভাঙো')}</div>
      <div className="row">
        <div className="pills">
          <button aria-pressed={which === 0} onClick={() => { setWhich(0); setOpen(new Set(['r'])) }}>☕ {t('Cha', 'চা')}</button>
          <button aria-pressed={which === 1} onClick={() => { setWhich(1); setOpen(new Set(['r'])) }}>🎓 {t('College admission', 'কলেজ ভর্তি')}</button>
        </div>
        <button className="btn small ghost" onClick={all}>{t('Open all', 'সব খোলো')}</button>
      </div>
      <ul className="c5-tree root"><TreeNode n={root} open={open} toggle={toggle} path="r" /></ul>
      <p className="note">{t(`Tap a box to break it down. The big job becomes ${leaves(root)} small steps, each easy enough to program.`, `বাক্সে চাপ দিয়ে ভাঙো। বড় কাজটি হয়ে যায় ${bd(leaves(root))} টি ছোট ধাপ, প্রতিটি সহজে প্রোগ্রাম করা যায়।`)}</p>
    </div>
  )
}

/** HSC grade point from marks (Bangladesh grading) */
const gp = (m: number) => m >= 80 ? 5 : m >= 70 ? 4 : m >= 60 ? 3.5 : m >= 50 ? 3 : m >= 40 ? 2 : m >= 33 ? 1 : 0

/** Sample residential slab rates (Tk per unit), for illustration */
const SLABS: [number, number][] = [[75, 5.26], [200, 7.2], [300, 7.59], [400, 8.02], [600, 12.67], [Infinity, 14.61]]

type Sys = 'bill' | 'gpa' | 'atm' | 'bkash'

function Ipo() {
  const t = useT()
  const [s, setS] = useState<Sys>('bill')
  const [units, setUnits] = useState(240)
  const [marks, setMarks] = useState([78, 85, 66])
  const [bal, setBal] = useState(12000)
  const [amt, setAmt] = useState(3500)
  const [send, setSend] = useState(1200)

  const n = (x: number) => t(x.toLocaleString('en-US', { maximumFractionDigits: 2 }), bd(x.toLocaleString('en-US', { maximumFractionDigits: 2 })))
  let inp: ReactNode, out: ReactNode; const proc: L2[] = []

  if (s === 'bill') {
    let left = units, prev = 0, total = 0
    for (const [top, r] of SLABS) {
      if (left <= 0) break
      const u = Math.min(left, top - prev)
      total += u * r
      proc.push([`${u} units × ${r} Tk = ${(u * r).toFixed(2)}`, `${bd(u)} ইউনিট × ${bd(r)} টাকা = ${bd((u * r).toFixed(2))}`])
      left -= u; prev = top
    }
    proc.push(['Add the slab amounts', 'সব স্তরের টাকা যোগ'])
    inp = <label className="c5-fld"><span>{t('Units used this month', 'এই মাসে ব্যবহৃত ইউনিট')}<b>{n(units)}</b></span><input type="range" min={0} max={700} step={5} value={units} onChange={e => setUnits(+e.target.value)} /></label>
    out = <><span className="big">{n(Math.round(total))} ৳</span>{t('energy charge (sample slab rates; VAT and demand charge not included)', 'বিদ্যুৎ বিল (নমুনা স্তর-হার; ভ্যাট ও ডিমান্ড চার্জ ছাড়া)')}</>
  } else if (s === 'gpa') {
    const names: L2[] = [['Bangla', 'বাংলা'], ['English', 'ইংরেজি'], ['ICT', 'ICT']]
    const g: number[] = marks.map(gp)
    const fail = g.includes(0)
    const avg = fail ? 0 : g.reduce((a, b) => a + b, 0) / g.length
    g.forEach((x, i) => proc.push([`${names[i][0]}: ${marks[i]} → ${x.toFixed(2)}`, `${names[i][1]}: ${bd(marks[i])} → ${bd(x.toFixed(2))}`]))
    proc.push(fail ? ['A 0 in any subject means fail', 'কোনো বিষয়ে ০ মানে ফেল'] : ['Average of the grade points', 'গ্রেড পয়েন্টের গড়'])
    inp = <>{names.map((nm, i) => <label key={i} className="c5-fld"><span>{t(nm[0], nm[1])}<b>{n(marks[i])}</b></span><input type="range" min={0} max={100} value={marks[i]} onChange={e => setMarks(marks.map((v, k) => k === i ? +e.target.value : v))} /></label>)}</>
    out = <><span className="big">GPA {fail ? t('0.00', '০.০০') : n(Math.round(avg * 100) / 100)}</span>{fail ? t('Failed', 'অকৃতকার্য') : t('Passed', 'উত্তীর্ণ')}</>
  } else if (s === 'atm') {
    const okMul = amt % 500 === 0, okBal = amt <= bal
    const n1000 = Math.floor(amt / 1000), n500 = (amt % 1000) / 500
    proc.push(['Check: amount is a multiple of 500?', 'যাচাই: টাকা ৫০০ এর গুণিতক?'], ['Check: amount ≤ balance?', 'যাচাই: টাকা ≤ ব্যালেন্স?'])
    if (okMul && okBal) proc.push(['Count notes: 1000s first, then 500s', 'নোট গোনা: আগে ১০০০, পরে ৫০০'], ['balance = balance − amount', 'ব্যালেন্স = ব্যালেন্স − টাকা'])
    inp = <>
      <label className="c5-fld"><span>{t('Balance', 'ব্যালেন্স')}<b>{n(bal)} ৳</b></span><input type="range" min={0} max={30000} step={500} value={bal} onChange={e => setBal(+e.target.value)} /></label>
      <label className="c5-fld"><span>{t('Withdraw', 'উত্তোলন')}<b>{n(amt)} ৳</b></span><input type="range" min={100} max={20000} step={100} value={amt} onChange={e => setAmt(+e.target.value)} /></label>
    </>
    out = !okMul ? <><span className="big">✗</span>{t('Amount must be a multiple of 500.', 'টাকা ৫০০ এর গুণিতক হতে হবে।')}</>
      : !okBal ? <><span className="big">✗</span>{t('Insufficient balance.', 'পর্যাপ্ত ব্যালেন্স নেই।')}</>
        : <><span className="big">💵 {n(amt)} ৳</span>{t(`${n1000} × 1000 + ${n500} × 500. New balance ${(bal - amt).toLocaleString('en-US')} ৳`, `${bd(n1000)} × ১০০০ + ${bd(n500)} × ৫০০। নতুন ব্যালেন্স ${bd((bal - amt).toLocaleString('en-US'))} ৳`)}</>
  } else {
    const fee = send > 100 ? 5 : 0
    proc.push(['Check the PIN', 'PIN যাচাই'], [`Fee = ${fee} Tk (sample: 5 Tk above 100 Tk)`, `চার্জ = ${bd(fee)} টাকা (নমুনা: ১০০ টাকার বেশি হলে ৫ টাকা)`], ['Cut amount + fee from sender, add amount to receiver', 'প্রেরক থেকে টাকা + চার্জ কাটা, প্রাপককে টাকা যোগ'], ['Make a transaction ID, send SMS to both', 'ট্রানজেকশন আইডি তৈরি, দুজনকে SMS'])
    inp = <label className="c5-fld"><span>{t('Send money to 01811…', '01811… নম্বরে পাঠাও')}<b>{n(send)} ৳</b></span><input type="range" min={10} max={5000} step={10} value={send} onChange={e => setSend(+e.target.value)} /></label>
    out = <><span className="big">✓ {n(send + fee)} ৳</span>{t('cut from your account; the receiver gets ', 'তোমার অ্যাকাউন্ট থেকে কাটা হলো; প্রাপক পাবে ')}{n(send)} ৳ + SMS</>
  }

  return (
    <div className="tool">
      <div className="tool-h">{t('IPO machine: every program takes input, processes it and gives output', 'IPO মেশিন: প্রতিটি প্রোগ্রাম ইনপুট নেয়, প্রক্রিয়া করে, আউটপুট দেয়')}</div>
      <div className="pills">
        {([['bill', '💡', 'Electricity bill', 'বিদ্যুৎ বিল'], ['gpa', '🎓', 'GPA', 'GPA'], ['atm', '🏧', 'ATM', 'ATM'], ['bkash', '📱', 'bKash send money', 'বিকাশ সেন্ড মানি']] as [Sys, string, string, string][]).map(([k, ic, en, bn]) =>
          <button key={k} aria-pressed={s === k} onClick={() => setS(k)}>{ic} {t(en, bn)}</button>)}
      </div>
      <div className="c5-ipo">
        <div className="i"><h4>{t('Input', 'ইনপুট')}</h4>{inp}</div>
        <div className="p"><h4>{t('Process', 'প্রক্রিয়া')}</h4><ol>{proc.map((p, i) => <li key={i}>{t(p[0], p[1])}</li>)}</ol></div>
        <div className="o"><h4>{t('Output', 'আউটপুট')}</h4>{out}</div>
      </div>
    </div>
  )
}

export default function Thinking() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Computational thinking</b> is a way of solving problems so that a computer (or a person) can carry out the solution. It has four parts: <b>decomposition</b>, <b>pattern recognition</b>, <b>abstraction</b> and <b>algorithm</b>. You already use it when you plan an Eid trip home or split a group project.</p>}
         bn={<p className="lede"><b>কম্পিউটেশনাল থিংকিং</b> হলো সমস্যা সমাধানের এমন উপায়, যাতে সমাধানটি কম্পিউটার (বা মানুষ) ধাপে ধাপে করতে পারে। এর চারটি অংশ: <b>ডিকম্পোজিশন</b>, <b>প্যাটার্ন রিকগনিশন</b>, <b>অ্যাবস্ট্র্যাকশন</b> ও <b>অ্যালগরিদম</b>। ঈদে বাড়ি যাওয়ার পরিকল্পনা বা গ্রুপ প্রজেক্ট ভাগ করার সময় তুমি এটি ব্যবহার করোই।</p>} />

      <h2>{t('The four parts', 'চারটি অংশ')}</h2>
      <Flips items={[
        { icon: '🔨', t: ['Decomposition', 'ডিকম্পোজিশন (বিভাজন)'], d: ['Break a big problem into small parts. “Run a college admission” becomes apply, select, inform, confirm.', 'বড় সমস্যাকে ছোট অংশে ভাঙা। “কলেজ ভর্তি চালানো” হয়ে যায় আবেদন, নির্বাচন, জানানো, নিশ্চিত করা।'] },
        { icon: '🔁', t: ['Pattern recognition', 'প্যাটার্ন রিকগনিশন'], d: ['Spot what repeats. Every subject uses the same rule: 80+ → 5.00, 70+ → 4.00 … so one rule works for all subjects.', 'যা বারবার আসে তা খুঁজে বের করা। প্রতিটি বিষয়ে একই নিয়ম: ৮০+ → ৫.০০, ৭০+ → ৪.০০ … তাই একটি নিয়মেই সব বিষয় চলে।'] },
        { icon: '🗺️', t: ['Abstraction', 'অ্যাবস্ট্র্যাকশন (বিমূর্তকরণ)'], d: ['Keep what matters, drop the rest. The Dhaka metro rail map shows only stations and lines, not every road and building.', 'যা দরকার তা রাখো, বাকিটা বাদ দাও। ঢাকা মেট্রোরেলের মানচিত্রে শুধু স্টেশন ও লাইন থাকে, প্রতিটি রাস্তা বা ভবন নয়।'] },
        { icon: '📝', t: ['Algorithm', 'অ্যালগরিদম'], d: ['Write the exact steps in order, so anyone can follow them and always get the right answer.', 'ঠিক ধাপগুলো ক্রমানুসারে লেখা, যাতে যে কেউ অনুসরণ করে সবসময় সঠিক উত্তর পায়।'] }
      ]} />
      <Decompose />
      <h3>{t('Which part of computational thinking?', 'কম্পিউটেশনাল থিংকিংয়ের কোন অংশ?')}</h3>
      <SortGame bins={[['Decomposition', 'ডিকম্পোজিশন'], ['Pattern', 'প্যাটার্ন'], ['Abstraction', 'অ্যাবস্ট্র্যাকশন'], ['Algorithm', 'অ্যালগরিদম']]} items={[
        { t: ['Splitting a cricket tournament app into teams, fixtures, scores and table', 'ক্রিকেট টুর্নামেন্ট অ্যাপকে দল, সূচি, স্কোর ও পয়েন্ট টেবিলে ভাগ করা'], bin: 0, why: ['Big job → parts.', 'বড় কাজ → অংশ।'] },
        { t: ['Noticing every month’s electricity bill uses the same slab rule', 'লক্ষ করা যে প্রতি মাসের বিদ্যুৎ বিল একই স্তর-নিয়মে হয়'], bin: 1, why: ['Something that repeats.', 'যা বারবার ঘটে।'] },
        { t: ['A Pathao map shows roads, but not the colour of buildings', 'পাঠাও ম্যাপে রাস্তা দেখায়, ভবনের রং নয়'], bin: 2, why: ['Only useful detail is kept.', 'শুধু দরকারি তথ্য রাখা।'] },
        { t: ['1. Insert card 2. Enter PIN 3. Enter amount 4. Take cash', '১. কার্ড ঢোকাও ২. PIN দাও ৩. টাকার পরিমাণ দাও ৪. টাকা নাও'], bin: 3, why: ['Ordered exact steps.', 'ক্রমানুসারে নির্দিষ্ট ধাপ।'] },
        { t: ['A student ID card shows name, roll and photo, but not hobbies', 'আইডি কার্ডে নাম, রোল ও ছবি থাকে, শখ নয়'], bin: 2, why: ['Unneeded details left out.', 'অপ্রয়োজনীয় তথ্য বাদ।'] },
        { t: ['Seeing that the 2, 5 and 7 times tables all follow “add the same number each time”', '২, ৫ ও ৭ এর নামতা সবই “প্রতিবার একই সংখ্যা যোগ” নিয়মে চলে তা দেখা'], bin: 1, why: ['A shared pattern.', 'একই প্যাটার্ন।'] },
        { t: ['Dividing Eid shopping into clothes, gifts, food and tickets', 'ঈদের কেনাকাটাকে জামা, উপহার, খাবার ও টিকিটে ভাগ করা'], bin: 0, why: ['Smaller sub-tasks.', 'ছোট উপ-কাজ।'] },
        { t: ['Writing the steps to calculate GPA so a computer can follow them', 'কম্পিউটার যাতে অনুসরণ করতে পারে, এমনভাবে GPA হিসাবের ধাপ লেখা'], bin: 3, why: ['Step-by-step method.', 'ধাপে ধাপে পদ্ধতি।'] }
      ]} />

      <h2>{t('The IPO model', 'IPO মডেল')}</h2>
      <T en={<p>Every program follows <b>Input → Process → Output</b>. Before writing code, ask three questions: what comes in, what must be done with it, and what should come out? Move the sliders and watch the process and output change.</p>}
         bn={<p>প্রতিটি প্রোগ্রাম <b>ইনপুট → প্রক্রিয়া → আউটপুট</b> মেনে চলে। কোড লেখার আগে তিনটি প্রশ্ন করো: কী ঢুকবে, তা দিয়ে কী করতে হবে, আর কী বের হবে? স্লাইডার সরাও, প্রক্রিয়া ও আউটপুট কীভাবে বদলায় দেখো।</p>} />
      <Ipo />
      <SortGame bins={[['Input', 'ইনপুট'], ['Process', 'প্রক্রিয়া'], ['Output', 'আউটপুট']]} items={[
        { t: ['Typing the PIN at an ATM', 'ATM এ PIN টাইপ করা'], bin: 0, why: ['Data going in.', 'ডেটা ঢুকছে।'] },
        { t: ['The bank server checks the balance', 'ব্যাংকের সার্ভার ব্যালেন্স যাচাই করে'], bin: 1, why: ['Work done on data.', 'ডেটা নিয়ে কাজ।'] },
        { t: ['Cash and a receipt come out', 'টাকা ও রসিদ বের হয়'], bin: 2, why: ['The result.', 'ফলাফল।'] },
        { t: ['Fingerprint scan for SIM registration', 'সিম নিবন্ধনে আঙুলের ছাপ স্ক্যান'], bin: 0, why: ['A sensor reads data.', 'সেন্সর ডেটা পড়ে।'] },
        { t: ['Matching the fingerprint with the NID database', 'আঙুলের ছাপ NID ডেটাবেজের সাথে মেলানো'], bin: 1, why: ['Comparing = processing.', 'তুলনা করা = প্রক্রিয়া।'] },
        { t: ['Metro rail speaker: “Next station: Agargaon”', 'মেট্রোরেলের ঘোষণা: “পরবর্তী স্টেশন: আগারগাঁও”'], bin: 2, why: ['Information given out.', 'তথ্য বের হচ্ছে।'] },
        { t: ['Adding the marks of all subjects', 'সব বিষয়ের নম্বর যোগ করা'], bin: 1, why: ['Calculation.', 'হিসাব।'] },
        { t: ['SMS: “Your HSC GPA is 5.00”', 'SMS: “তোমার HSC GPA ৫.০০”'], bin: 2, why: ['The answer sent to you.', 'তোমাকে পাঠানো উত্তর।'] }
      ]} />
    </>
  )
}
