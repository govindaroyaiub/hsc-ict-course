import { Suspense, useEffect } from 'react'
import { Link, Navigate, NavLink, useParams } from 'react-router-dom'
import { findChapter } from '../chapters'
import { useT } from '../lib/i18n'
import { setDone, useProgress } from '../lib/progress'
import { save } from '../lib/store'

export default function LessonPage() {
  const { chapter, lesson } = useParams()
  const t = useT()
  const done = useProgress()
  const c = findChapter(chapter)
  const i = c ? c.lessons.findIndex(l => l.id === lesson) : -1
  useEffect(() => { window.scrollTo(0, 0); if (chapter && lesson) save('last', `${chapter}/${lesson}`) }, [chapter, lesson])
  if (!c) return <Navigate to="/" replace />
  if (i < 0) return <Navigate to={`/${c.id}`} replace />
  const L = c.lessons[i], prev = c.lessons[i - 1], next = c.lessons[i + 1]
  const key = `${c.id}/${L.id}`
  const count = c.lessons.filter(l => done[`${c.id}/${l.id}`]).length

  return (
    <div className="lesson-wrap">
      <aside className="side">
        <div className="side-head">
          <span className="cno">{t(`Chapter ${c.no}`, `অধ্যায় ${'০১২৩৪৫৬৭৮৯'[c.no]}`)}</span>
          <b>{t(c.en, c.bn)}</b>
          <span>{t(`${count} of ${c.lessons.length} done`, `${c.lessons.length} টির মধ্যে ${count} টি শেষ`)}</span>
          <div className="bar"><i style={{ width: `${(count / c.lessons.length) * 100}%` }} /></div>
        </div>
        <ol className="side-list">
          {c.lessons.map(l => (
            <li key={l.id}>
              <NavLink to={`/${c.id}/${l.id}`} className={done[`${c.id}/${l.id}`] ? 'done' : ''}>{t(l.en, l.bn)}</NavLink>
            </li>
          ))}
        </ol>
      </aside>
      <main className="lesson">
        <h1>{t(L.en, L.bn)}</h1>
        <Suspense fallback={<div className="loading">…</div>}>
          <L.C />
        </Suspense>
        <div className="lesson-foot">
          <label className="check">
            <input type="checkbox" checked={!!done[key]} onChange={e => setDone(key, e.target.checked)} />
            {t('I understand this lesson', 'এই পাঠটি বুঝেছি')}
          </label>
          <div className="pn">
            {prev && <Link className="btn ghost" to={`/${c.id}/${prev.id}`}>← {t(prev.en, prev.bn)}</Link>}
            {next && <Link className="btn" to={`/${c.id}/${next.id}`}>{t(next.en, next.bn)} →</Link>}
          </div>
        </div>
      </main>
    </div>
  )
}
