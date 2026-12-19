import { useEffect, useMemo, useRef, useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { sql as sqlLang, SQLite } from '@codemirror/lang-sql'
import type { Database } from 'sql.js'
import { useT } from '../lib/i18n'
import { load, save } from '../lib/store'
import { useWide } from '../lib/useWide'
import { bd } from '../ict/kit'
import { freshDb, type Res } from './sql'

export type SqlTask = { en: string; bn: string; ok: (last: Res | null, db: Database) => boolean }

/** Plain result table */
export function ResultTable({ r, max = 50 }: { r: Res; max?: number }) {
  const t = useT()
  return (
    <div className="sq-res">
      <table className="t left small">
        <thead><tr>{r.columns.map((c, k) => <th key={k}>{c}</th>)}</tr></thead>
        <tbody>{r.values.slice(0, max).map((row, i) => <tr key={i}>{row.map((v, k) => <td key={k} className="m">{v === null ? <i className="sq-null">NULL</i> : String(v)}</td>)}</tr>)}</tbody>
      </table>
      <small>{t(`${r.values.length} row(s)`, `${bd(r.values.length)} টি সারি`)}{r.values.length > max && t(`, first ${max} shown`, `, প্রথম ${bd(max)} টি দেখানো হলো`)}</small>
    </div>
  )
}

type Out = { kind: 'rows'; r: Res } | { kind: 'ok'; n: number } | { kind: 'err'; msg: string }

/** SQL editor that runs on a real SQLite database in the browser */
export function SqlLab({ id, starter, tasks = [], height = 170, seed }: { id: string; starter: string; tasks?: SqlTask[]; height?: number; seed?: string }) {
  const t = useT()
  const wide = useWide()
  const key = 'sql.' + id
  const [code, setCode] = useState(() => load<string>(key, starter))
  const [out, setOut] = useState<Out | null>(null)
  const [busy, setBusy] = useState(true)
  const [done, setDone] = useState<boolean[]>(() => load<boolean[]>(key + '.done', []))
  const db = useRef<Database | null>(null)
  const ext = useMemo(() => [sqlLang({ dialect: SQLite, upperCaseKeywords: true })], [])

  const reset = async () => {
    setBusy(true)
    try { db.current?.close(); db.current = await freshDb(seed); setOut(null) }
    catch { setOut({ kind: 'err', msg: t('Could not load the database engine. Check your connection and reload.', 'ডেটাবেজ ইঞ্জিন লোড হয়নি। ইন্টারনেট সংযোগ দেখে পেজটি আবার লোড করো।') }) }
    setBusy(false)
  }
  useEffect(() => { reset(); return () => { db.current?.close(); db.current = null } }, [seed]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const h = setTimeout(() => save(key, code), 300); return () => clearTimeout(h) }, [code, key])

  const run = (src = code) => {
    const d = db.current
    if (!d) return
    try {
      const r = d.exec(src)
      const n = d.getRowsModified()
      const last = r.length ? r[r.length - 1] : null
      setOut(last ? { kind: 'rows', r: last } : { kind: 'ok', n })
      if (tasks.length) {
        const nd = tasks.map((k, i) => done[i] || (() => { try { return k.ok(last, d) } catch { return false } })())
        setDone(nd); save(key + '.done', nd)
      }
    } catch (e) { setOut({ kind: 'err', msg: String((e as Error).message || e) }) }
  }

  const result = (
    <div className="sq-out" aria-live="polite">
      {busy ? <span className="sq-msg">{t('Loading SQLite…', 'SQLite লোড হচ্ছে…')}</span>
        : !out ? <span className="sq-msg">{t('Press Run to see the result here.', 'Run চাপলে ফলাফল এখানে দেখাবে।')}</span>
          : out.kind === 'rows' ? <ResultTable r={out.r} />
            : out.kind === 'ok' ? <span className="sq-msg ok">✓ {t(`Done. Rows changed: ${out.n}`, `সম্পন্ন। পরিবর্তিত সারি: ${bd(out.n)}`)}</span>
              : <span className="sq-msg bad">⚠ {out.msg}</span>}
    </div>
  )

  return (
    <div className="lab sq">
      <div className="ed">
        <div className="pv-bar"><span>SQL</span>
          {wide && <button className="btn small ghost" onClick={() => { if (code === starter || window.confirm(t('Reset to the starting query? Your changes will be lost.', 'শুরুর কোয়েরিতে ফিরে যাবে? তোমার পরিবর্তন মুছে যাবে।'))) setCode(starter) }}>{t('Reset code', 'কোড রিসেট')}</button>}
          <button className="btn small ghost" onClick={reset} title={t('Undo every change made to the tables', 'টেবিলে করা সব পরিবর্তন বাতিল')}>{t('Reset data', 'ডেটা রিসেট')}</button>
          <button className="btn small" disabled={busy} onClick={() => run(wide ? code : starter)}>▶ Run</button>
        </div>
        {wide
          ? <div onKeyDown={e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run() } }}>
            <CodeMirror value={code} height={height + 'px'} extensions={ext} theme="light" onChange={setCode} basicSetup={{ foldGutter: false }} />
          </div>
          : <pre className="code sq-ro">{starter}</pre>}
        {result}
      </div>
      {wide ? <p className="note">{t('Ctrl + Enter also runs the query.', 'Ctrl + Enter চাপলেও কোয়েরি চলবে।')}</p>
        : <p className="note">{t('Editing SQL needs a laptop or desktop. On a phone you can run the example.', 'SQL লেখার জন্য ল্যাপটপ বা ডেস্কটপ লাগবে। ফোনে উদাহরণটি চালিয়ে দেখতে পারো।')}</p>}
      {tasks.length > 0 && (
        <div className="tasks">
          <b>{t('Your tasks', 'তোমার কাজ')} ({t(String(done.filter(Boolean).length), bd(done.filter(Boolean).length))}/{t(String(tasks.length), bd(tasks.length))})</b>
          <ul>{tasks.map((k, i) => <li key={i} className={done[i] ? 'ok' : ''}>{t(k.en, k.bn)}</li>)}</ul>
        </div>
      )}
    </div>
  )
}
