import { Suspense, lazy } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { findChapter } from './chapters'
import { useLang, useT } from './lib/i18n'
import Home from './pages/Home'
import LessonPage from './components/LessonPage'

const Simulator = lazy(() => import('./web/Simulator'))

function Header() {
  const { lang, setLang } = useLang()
  const t = useT()
  return (
    <header className="top">
      <Link to="/" className="brand"><img src="/icon-192.png" alt="" width={32} height={32} />HSC ICT</Link>
      <nav className="chap-nav">
        <NavLink to="/simulator">{t('Website simulator', 'ওয়েবসাইট সিমুলেটর')}</NavLink>
      </nav>
      <div className="lang" role="group" aria-label="Language">
        <button aria-pressed={lang === 'bn'} onClick={() => setLang('bn')}>বাংলা</button>
        <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      </div>
    </header>
  )
}

function ChapterIndex() {
  const { chapter } = useParams()
  const c = findChapter(chapter)
  return c ? <Navigate to={`/${c.id}/${c.lessons[0].id}`} replace /> : <Navigate to="/" replace />
}

export default function App() {
  return (
    <>
      <Header />
      <Suspense fallback={<div className="loading">…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/simulator" element={<Simulator />} />
          <Route path="/:chapter" element={<ChapterIndex />} />
          <Route path="/:chapter/:lesson" element={<LessonPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  )
}
