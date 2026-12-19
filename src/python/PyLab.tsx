import { useEffect, useMemo, useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { useT } from '../lib/i18n'
import { load, save } from '../lib/store'
import { useWide } from '../lib/useWide'
import { bd } from '../ict/kit'
import { pyReady, runPy, stopPy, type PyResult, type Step } from './py'

export type PyTask = { en: string; bn: string; ok: (r: PyResult, code: string) => boolean }

/** Task helper: program output (input echo excluded; trimmed, spaces squashed) equals the expected text */
export const outIs = (en: string, bn: string, want: string): PyTask => ({
  en, bn, ok: r => !r.error && norm(r.prog) === norm(want)
})
/** Task helper: output contains every piece and the code contains every snippet */
export const outHas = (en: string, bn: string, pieces: string[], code: string[] = []): PyTask => ({
  en, bn, ok: (r, c) => !r.error && pieces.every(p => r.prog.includes(p)) && code.every(s => c.includes(s))
})
const norm = (s: string) => s.trim().split('\n').map(l => l.trimEnd().replace(/\s+/g, ' ')).join('\n')

const HINTS: [RegExp, string, string][] = [
  [/IndentationError/, 'Indentation is wrong: lines inside if/for/while/def must be pushed in by the same spaces (usually 4).', 'ইনডেন্টেশন ভুল: if/for/while/def এর ভেতরের লাইনগুলো সমান ফাঁকা (সাধারণত ৪টি স্পেস) দিয়ে ভেতরে রাখতে হবে।'],
  [/SyntaxError/, 'Python could not read this line. Check for a missing colon (:), bracket or quote.', 'পাইথন লাইনটি বুঝতে পারেনি। কোলন (:), ব্র্যাকেট বা উদ্ধৃতিচিহ্ন বাদ পড়েছে কি না দেখো।'],
  [/NameError/, 'A name is used before it was given a value, or it is misspelt (Python is case-sensitive).', 'কোনো নাম মান পাওয়ার আগেই ব্যবহার হয়েছে, অথবা বানান ভুল (পাইথন বড়-ছোট হাতের অক্ষর আলাদা ধরে)।'],
  [/TypeError: '(tuple|str)' object does not support item assignment/, 'A tuple or string cannot be changed after it is made (it is immutable). Make a new one, or use a list.', 'টাপল বা স্ট্রিং তৈরির পর বদলানো যায় না (ইমিউটেবল)। নতুন একটি বানাও, অথবা লিস্ট ব্যবহার করো।'],
  [/TypeError/, 'Two values of types that do not fit together, e.g. text + number. input() always gives text: use int() or float().', 'দুটি মানের টাইপ মেলেনি, যেমন টেক্সট + সংখ্যা। input() সবসময় টেক্সট দেয়: int() বা float() ব্যবহার করো।'],
  [/ValueError/, 'The value has the right type but a wrong form, e.g. int("abc").', 'মানের টাইপ ঠিক কিন্তু রূপ ভুল, যেমন int("abc")।'],
  [/ZeroDivisionError/, 'Division by zero is not allowed.', 'শূন্য দিয়ে ভাগ করা যায় না।'],
  [/IndexError/, 'The index is outside the list. A list of n items has indexes 0 to n−1.', 'ইনডেক্সটি লিস্টের বাইরে। n টি উপাদানের লিস্টে ইনডেক্স ০ থেকে n−১।'],
  [/KeyError/, 'That key is not in the dictionary.', 'ডিকশনারিতে ওই কি নেই।'],
  [/EOFError/, 'input() asked for more lines than you gave in the Input box.', 'Input বক্সে যত লাইন দিয়েছ, input() তার চেয়ে বেশি চেয়েছে।'],
  [/FileNotFoundError/, 'That file does not exist yet. Write it first with mode "w".', 'ফাইলটি এখনো নেই। আগে "w" মোডে লিখে তৈরি করো।']
]

/** Trace table built from the steps Python recorded */
export function TraceTable({ steps, max = 60 }: { steps: Step[]; max?: number }) {
  const t = useT()
  const names = useMemo(() => { const s: string[] = []; for (const st of steps) for (const [k] of st.vars) if (!s.includes(k)) s.push(k); return s }, [steps])
  return (
    <div className="tscroll py-trace">
      <table className="t small">
        <thead><tr><th>{t('Step', 'ধাপ')}</th><th>{t('Line', 'লাইন')}</th>{names.map(n => <th key={n} className="m">{n}</th>)}<th>{t('Output', 'আউটপুট')}</th></tr></thead>
        <tbody>{steps.slice(0, max).map((st, i) => {
          const prev = i ? Object.fromEntries(steps[i - 1].vars) : {}
          const cur = Object.fromEntries(st.vars)
          return <tr key={i}><td>{t(String(i + 1), bd(i + 1))}</td><td className="m">{st.line}</td>
            {names.map(n => <td key={n} className={'m' + (cur[n] !== undefined && cur[n] !== prev[n] ? ' py-ch' : '')}>{cur[n] ?? ''}</td>)}
            <td className="m py-o">{st.out.trimEnd()}</td></tr>
        })}</tbody>
      </table>
      {steps.length > max && <small>{t(`First ${max} of ${steps.length} steps shown.`, `${bd(steps.length)} টি ধাপের প্রথম ${bd(max)} টি দেখানো হলো।`)}</small>}
    </div>
  )
}

/** Python editor that runs real Python (Pyodide) in a worker */
export function PyLab({ id, starter, tasks = [], stdin = '', trace = false, height = 200 }: { id: string; starter: string; tasks?: PyTask[]; stdin?: string; trace?: boolean; height?: number }) {
  const t = useT()
  const wide = useWide()
  const key = 'py.' + id
  const [code, setCode] = useState(() => load<string>(key, starter))
  const [inp, setInp] = useState(stdin)
  const [res, setRes] = useState<PyResult | null>(null)
  const [state, setState] = useState<'boot' | 'idle' | 'run' | 'fail'>('boot')
  const [showTrace, setShowTrace] = useState(trace)
  const [done, setDone] = useState<boolean[]>(() => load<boolean[]>(key + '.done', []))
  const ext = useMemo(() => [python()], [])

  useEffect(() => { let live = true; pyReady().then(() => live && setState('idle'), () => live && setState('fail')); return () => { live = false } }, [])
  useEffect(() => { const h = setTimeout(() => save(key, code), 300); return () => clearTimeout(h) }, [code, key])

  const run = async (src: string) => {
    setState('run')
    const lines = inp === '' ? [] : inp.replace(/\n$/, '').split('\n')
    const r = { ...await runPy(src, { stdin: lines, trace: showTrace }), inp: lines }
    setRes(r); setState('idle')
    if (tasks.length && !r.timeout) {
      const nd = tasks.map((k, i) => done[i] || (() => { try { return k.ok(r, src) } catch { return false } })())
      setDone(nd); save(key + '.done', nd)
    }
  }
  const src = wide ? code : starter
  const hint = res?.error ? HINTS.find(h => h[0].test(res.error!)) : undefined
  const usesInput = /\binput\s*\(/.test(src)

  return (
    <div className="lab py">
      <div className="ed">
        <div className="pv-bar"><span>main.py</span>
          {wide && <button className="btn small ghost" onClick={() => { if (code === starter || window.confirm(t('Reset to the starting code? Your changes will be lost.', 'শুরুর কোডে ফিরে যাবে? তোমার পরিবর্তন মুছে যাবে।'))) setCode(starter) }}>{t('Reset', 'রিসেট')}</button>}
          <label className="py-tg"><input type="checkbox" checked={showTrace} onChange={e => setShowTrace(e.target.checked)} />{t('Trace table', 'ট্রেস টেবিল')}</label>
          {state === 'run'
            ? <button className="btn small ghost" onClick={stopPy}>■ {t('Stop', 'থামাও')}</button>
            : <button className="btn small" disabled={state !== 'idle'} onClick={() => run(src)}>▶ Run</button>}
        </div>
        {wide
          ? <div onKeyDown={e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && state === 'idle') { e.preventDefault(); run(code) } }}>
            <CodeMirror value={code} height={height + 'px'} extensions={ext} theme="light" onChange={setCode} basicSetup={{ foldGutter: false }} />
          </div>
          : <pre className="code py-ro">{starter}</pre>}
        {usesInput && (
          <label className="py-in"><span>{t('Input (one value per line, used by input())', 'ইনপুট (প্রতি লাইনে একটি মান, input() এখান থেকে নেবে)')}</span>
            <textarea rows={Math.min(4, Math.max(2, inp.split('\n').length))} value={inp} onChange={e => setInp(e.target.value)} spellCheck={false} />
          </label>
        )}
        <div className="py-out" aria-live="polite">
          {state === 'boot' ? <span className="sq-msg">{t('Loading Python… (about 12 MB the first time, then it works offline)', 'পাইথন লোড হচ্ছে… (প্রথমবার প্রায় ১২ MB, এরপর অফলাইনেও চলবে)')}</span>
            : state === 'fail' ? <span className="sq-msg bad">⚠ {t('Python could not load. Check your connection and reload the page.', 'পাইথন লোড হয়নি। ইন্টারনেট সংযোগ দেখে পেজটি আবার লোড করো।')}</span>
              : state === 'run' ? <span className="sq-msg">{t('Running…', 'চলছে…')}</span>
                : !res ? <span className="sq-msg">{t('Press Run to see the output here.', 'Run চাপলে আউটপুট এখানে দেখাবে।')}</span>
                  : res.timeout ? <span className="sq-msg bad">⏱ {t('Stopped: the program ran for more than 5 seconds. Is there an endless loop?', 'থামানো হলো: প্রোগ্রামটি ৫ সেকেন্ডের বেশি চলেছে। কোথাও অসীম লুপ আছে কি?')}</span>
                    : <>
                      {res.out && <pre className="py-stdout">{res.out}</pre>}
                      {!res.out && !res.error && <span className="sq-msg">{t('(no output)', '(কোনো আউটপুট নেই)')}</span>}
                      {res.error && <div className="py-err"><b>⚠ {res.error}</b>{hint && <p>{t(hint[1], hint[2])}</p>}</div>}
                    </>}
        </div>
      </div>
      {showTrace && res?.steps && res.steps.length > 0 && <TraceTable steps={res.steps} />}
      {wide ? <p className="note">{t('Ctrl + Enter also runs the code.', 'Ctrl + Enter চাপলেও কোড চলবে।')}</p>
        : <p className="note">{t('Editing code needs a laptop or desktop. On a phone you can run the example.', 'কোড লেখার জন্য ল্যাপটপ বা ডেস্কটপ লাগবে। ফোনে উদাহরণটি চালিয়ে দেখতে পারো।')}</p>}
      {tasks.length > 0 && (
        <div className="tasks">
          <b>{t('Your tasks', 'তোমার কাজ')} ({t(String(done.filter(Boolean).length), bd(done.filter(Boolean).length))}/{t(String(tasks.length), bd(tasks.length))})</b>
          <ul>{tasks.map((k, i) => <li key={i} className={done[i] ? 'ok' : ''}>{t(k.en, k.bn)}</li>)}</ul>
        </div>
      )}
    </div>
  )
}
