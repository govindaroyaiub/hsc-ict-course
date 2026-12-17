import { useEffect, useMemo, useRef, useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { html as htmlLang } from '@codemirror/lang-html'
import { css as cssLang } from '@codemirror/lang-css'
import { useT } from '../lib/i18n'
import { load, save } from '../lib/store'
import { useWide } from '../lib/useWide'
import { buildDoc } from './preview'
import { useDark } from './CodeLab'
import { TEMPLATES, type Project } from './templates'

const DOMAIN = 'amar-site.com.bd'

const msgPage = (title: string, body: string) =>
  `<!DOCTYPE html><html><body style="font-family:system-ui,sans-serif;padding:40px;color:#333"><h1 style="font-size:28px">${title}</h1><p>${body}</p></body></html>`

export default function Simulator() {
  const t = useT()
  const wide = useWide()
  const dark = useDark()
  const [proj, setProj] = useState<Project>(() => load<Project>('sim.project', TEMPLATES[0].make()))
  const names = Object.keys(proj.files)
  const [cur, setCur] = useState(() => (names.includes('index.html') ? 'index.html' : names[0]))
  const [hist, setHist] = useState<string[]>(['index.html'])
  const [hi, setHi] = useState(0)
  const [ext, setExt] = useState<string | null>(null)
  const [live, setLive] = useState(proj)
  const frame = useRef<HTMLIFrameElement>(null)
  const page = hist[hi]

  useEffect(() => { const h = setTimeout(() => { setLive(proj); save('sim.project', proj) }, 300); return () => clearTimeout(h) }, [proj])

  function go(p: string) {
    setExt(null)
    const nh = [...hist.slice(0, hi + 1), p]
    setHist(nh); setHi(nh.length - 1)
  }
  useEffect(() => {
    const f = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return
      const href: string | undefined = e.data?.hscNav
      if (e.data?.hscForm) { alertBox(t('Form sent: ', 'ফর্ম পাঠানো হলো: ') + (e.data.hscForm as [string, string][]).map(([k, v]) => `${k} = ${v}`).join(', ')); return }
      if (!href) return
      if (/^(https?:)?\/\//i.test(href) || /^(mailto|tel):/i.test(href)) { setExt(href); return }
      go(href.replace(/^\.\//, '').split('#')[0] || page)
    }
    addEventListener('message', f)
    return () => removeEventListener('message', f)
  })
  const [note, setNote] = useState('')
  const alertBox = (s: string) => { setNote(s); setTimeout(() => setNote(''), 5000) }

  const srcdoc = useMemo(() => {
    if (ext) return msgPage(t('Outside link', 'বাইরের লিংক'), t(`This would open <b>${ext.replace(/</g, '&lt;')}</b>. The simulator only shows the pages of your own site.`, `এটি <b>${ext.replace(/</g, '&lt;')}</b> খুলত। সিমুলেটর শুধু তোমার নিজের সাইটের পেজ দেখায়।`))
    const src = live.files[page]
    if (src == null) return msgPage('404 Not Found', t(`There is no file named <b>${page.replace(/</g, '&lt;')}</b> in your site. Check the spelling in your link, or create the file.`, `তোমার সাইটে <b>${page.replace(/</g, '&lt;')}</b> নামে কোনো ফাইল নেই। লিংকের বানান দেখো, অথবা ফাইলটি তৈরি করো।`))
    if (page.endsWith('.css')) return msgPage(page, t('This is a stylesheet. Link it from a page with &lt;link rel="stylesheet" href="' + page + '"&gt;.', 'এটি একটি স্টাইলশিট। পেজে &lt;link rel="stylesheet" href="' + page + '"&gt; দিয়ে যুক্ত করো।'))
    return buildDoc(src, live.files)
  }, [live, page, ext, t])

  const setFile = (v: string) => setProj({ ...proj, files: { ...proj.files, [cur]: v } })
  function addFile() {
    let n = window.prompt?.(t('New file name (e.g. gallery.html or style.css)', 'নতুন ফাইলের নাম (যেমন gallery.html বা style.css)'), 'page.html')
    if (!n) return
    n = n.trim().toLowerCase().replace(/\s+/g, '-')
    if (!/\.(html|css)$/.test(n)) n += '.html'
    if (proj.files[n] != null) return setCur(n)
    const body = n.endsWith('.css') ? 'body {\n  font-family: sans-serif;\n}\n' : `<!DOCTYPE html>\n<html>\n<head>\n  <title>${n.replace('.html', '')}</title>\n</head>\n<body>\n  <h1>${n.replace('.html', '')}</h1>\n  <p><a href="index.html">Home</a></p>\n</body>\n</html>\n`
    setProj({ ...proj, files: { ...proj.files, [n]: body } }); setCur(n)
  }
  function delFile(n: string) {
    if (n === 'index.html') return alertBox(t('index.html is the home page and cannot be deleted.', 'index.html হলো হোম পেজ, এটি মোছা যাবে না।'))
    if (!window.confirm(t(`Delete ${n}?`, `${n} মুছে ফেলবে?`))) return
    const f = { ...proj.files }; delete f[n]
    setProj({ ...proj, files: f }); if (cur === n) setCur('index.html')
  }
  function applyTemplate(k: number) {
    if (!window.confirm(t('Replace your current site with this template? Your files will be lost.', 'বর্তমান সাইটের বদলে এই টেমপ্লেট নেবে? তোমার ফাইলগুলো মুছে যাবে।'))) return
    const p = TEMPLATES[k].make(); setProj(p); setCur('index.html'); setHist(['index.html']); setHi(0); setExt(null)
  }
  function download() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([proj.files[cur]], { type: cur.endsWith('.css') ? 'text/css' : 'text/html' }))
    a.download = cur; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  const extn = useMemo(() => [cur.endsWith('.css') ? cssLang() : htmlLang()], [cur])

  const browser = (
    <div className="browser">
      <div className="bbar">
        <button onClick={() => { setExt(null); setHi(Math.max(0, hi - 1)) }} disabled={hi === 0 && !ext} aria-label={t('Back', 'পেছনে')}>←</button>
        <button onClick={() => { setExt(null); setHi(Math.min(hist.length - 1, hi + 1)) }} disabled={hi >= hist.length - 1} aria-label={t('Forward', 'সামনে')}>→</button>
        <button onClick={() => setLive({ ...proj })} aria-label={t('Reload', 'রিলোড')}>⟳</button>
        <form className="addr" onSubmit={e => { e.preventDefault(); const v = (new FormData(e.currentTarget).get('u') as string).replace(/^https?:\/\//, '').replace(DOMAIN, '').replace(/^\//, ''); go(v || 'index.html') }}>
          <span>🔒 https://{DOMAIN}/</span>
          <input key={page + ext} name="u" defaultValue={ext ? ext : page === 'index.html' ? '' : page} aria-label={t('Address', 'ঠিকানা')} />
        </form>
      </div>
      <iframe ref={frame} title={t('Your website', 'তোমার ওয়েবসাইট')} sandbox="allow-scripts allow-forms" srcDoc={srcdoc} />
      {note && <div className="pv-msg" role="status">{note}<button onClick={() => setNote('')} aria-label="close">×</button></div>}
    </div>
  )

  return (
    <main className="sim">
      <div className="sim-head">
        <div>
          <h1>{t('Website simulator', 'ওয়েবসাইট সিমুলেটর')}</h1>
          <p className="note">{t('Build a multi-page website. Links between your pages work in the browser on the right, just like a real site. Saved on this device.', 'একাধিক পেজের ওয়েবসাইট বানাও। ডানের ব্রাউজারে তোমার পেজগুলোর লিংক আসল সাইটের মতোই কাজ করবে। এই ডিভাইসে সংরক্ষিত থাকে।')}</p>
        </div>
        <label className="tpl">{t('Start from', 'শুরু করো')}:
          <select value="" onChange={e => e.target.value !== '' && applyTemplate(+e.target.value)}>
            <option value="">{t('choose a template…', 'টেমপ্লেট বাছাই করো…')}</option>
            {TEMPLATES.map((x, k) => <option key={k} value={k}>{t(x.en, x.bn)}</option>)}
          </select>
        </label>
      </div>
      {!wide ? (
        <>
          <div className="mobile-note">{t('Editing needs a laptop or desktop. You can still browse the site you built.', 'এডিট করতে ল্যাপটপ বা ডেস্কটপ লাগবে। তবে তোমার বানানো সাইটটি ঘুরে দেখতে পারো।')}</div>
          {browser}
        </>
      ) : (
        <div className="sim-grid">
          <aside className="files">
            <div className="files-h"><b>{t('Files', 'ফাইল')}</b><button className="btn small" onClick={addFile}>+ {t('New', 'নতুন')}</button></div>
            <ul>
              {names.map(n => (
                <li key={n} className={n === cur ? 'on' : ''}>
                  <button className="fn" onClick={() => { setCur(n); if (n.endsWith('.html')) go(n) }}>{n.endsWith('.css') ? '🎨' : '📄'} {n}</button>
                  {n !== 'index.html' && <button className="x" onClick={() => delFile(n)} aria-label={t(`Delete ${n}`, `${n} মুছো`)}>×</button>}
                </li>
              ))}
            </ul>
            <button className="btn small ghost" onClick={download}>⬇ {t('Download', 'ডাউনলোড')} {cur}</button>
            <p className="note">{t('Images you can use:', 'যে ছবিগুলো ব্যবহার করা যাবে:')} <code>shapla.jpg</code> <code>boat.jpg</code> <code>flag.png</code> <code>avatar.png</code></p>
          </aside>
          <div className="ed">
            <div className="pv-bar"><span>{cur}</span></div>
            <CodeMirror value={proj.files[cur] ?? ''} height="calc(100vh - 250px)" extensions={extn} theme={dark ? 'dark' : 'light'} onChange={setFile} basicSetup={{ foldGutter: false }} />
          </div>
          {browser}
        </div>
      )}
    </main>
  )
}
