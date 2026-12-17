import { useEffect, useMemo, useRef, useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { html as htmlLang } from '@codemirror/lang-html'
import { useT } from '../lib/i18n'
import { load, save } from '../lib/store'
import { useWide } from '../lib/useWide'
import { buildDoc } from './preview'

export type Task = { en: string; bn: string; ok: (d: Document) => boolean }

/** The app uses a light theme only */
export const useDark = () => false

export function Preview({ code, height = 360, title }: { code: string; height?: number; title?: string }) {
  const t = useT()
  const ref = useRef<HTMLIFrameElement>(null)
  const [msg, setMsg] = useState('')
  useEffect(() => {
    const f = (e: MessageEvent) => {
      if (e.source !== ref.current?.contentWindow) return
      if (e.data?.hscNav) setMsg(t(`This link goes to: ${e.data.hscNav}${e.data.blank ? ' (new tab)' : ''}`, `এই লিংকটি যাবে: ${e.data.hscNav}${e.data.blank ? ' (নতুন ট্যাবে)' : ''}`))
      if (e.data?.hscForm) setMsg(t('Form sent: ', 'ফর্ম পাঠানো হলো: ') + (e.data.hscForm as [string, string][]).map(([k, v]) => `${k} = ${v}`).join(', ') || '—')
    }
    addEventListener('message', f)
    return () => removeEventListener('message', f)
  }, [t])
  return (
    <div className="pv">
      <div className="pv-bar"><i /><i /><i /><span>{title || t('Preview', 'প্রিভিউ')}</span></div>
      <iframe ref={ref} title={t('Preview', 'প্রিভিউ')} sandbox="allow-scripts allow-forms" srcDoc={buildDoc(code)} style={{ height }} />
      {msg && <div className="pv-msg" role="status">{msg}<button onClick={() => setMsg('')} aria-label="close">×</button></div>}
    </div>
  )
}

export function CodeLab({ id, starter, tasks = [], height = 380 }: { id: string; starter: string; tasks?: Task[]; height?: number }) {
  const t = useT()
  const wide = useWide()
  const dark = useDark()
  const key = 'lab.' + id
  const [code, setCode] = useState(() => load<string>(key, starter))
  const [live, setLive] = useState(code)
  useEffect(() => { const h = setTimeout(() => { setLive(code); save(key, code) }, 300); return () => clearTimeout(h) }, [code, key])
  const doc = useMemo(() => new DOMParser().parseFromString(live, 'text/html'), [live])
  const res = tasks.map(k => { try { return k.ok(doc) } catch { return false } })
  const ext = useMemo(() => [htmlLang()], [])

  if (!wide) return (
    <div className="lab">
      <div className="mobile-note">{t('The live editor needs a laptop or desktop. Here is the example code and what it shows.', 'লাইভ এডিটরের জন্য ল্যাপটপ বা ডেস্কটপ লাগবে। নিচে উদাহরণের কোড ও তার ফলাফল দেওয়া হলো।')}</div>
      <pre className="code">{starter}</pre>
      <Preview code={starter} height={260} />
    </div>
  )

  return (
    <div className="lab">
      <div className="lab-grid">
        <div className="ed">
          <div className="pv-bar"><span>index.html</span>
            <button className="btn small ghost" onClick={() => { if (code === starter || window.confirm(t('Reset to the starting code? Your changes will be lost.', 'শুরুর কোডে ফিরে যাবে? তোমার পরিবর্তন মুছে যাবে।'))) setCode(starter) }}>{t('Reset', 'রিসেট')}</button>
          </div>
          <CodeMirror value={code} height={height + 'px'} extensions={ext} theme={dark ? 'dark' : 'light'} onChange={setCode} basicSetup={{ foldGutter: false }} />
        </div>
        <Preview code={live} height={height} />
      </div>
      {tasks.length > 0 && (
        <div className="tasks">
          <b>{t('Your tasks', 'তোমার কাজ')} ({res.filter(Boolean).length}/{tasks.length})</b>
          <ul>{tasks.map((k, i) => <li key={i} className={res[i] ? 'ok' : ''}>{t(k.en, k.bn)}</li>)}</ul>
        </div>
      )}
    </div>
  )
}
