import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { chapters, findChapter, type Chapter } from '../chapters'
import { T, useT } from '../lib/i18n'
import { useProgress } from '../lib/progress'
import { load } from '../lib/store'
import { useInstall } from '../lib/install'

const bn = (n: number) => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[+d])

export default function Home() {
  const t = useT()
  const done = useProgress()
  const last = load<string>('last', '')
  const [lc, ll] = last.split('/')
  const lastCh = findChapter(lc)
  const lastL = lastCh?.lessons.find(l => l.id === ll)
  const live = chapters.filter(c => !c.soon)
  const nLessons = live.reduce((s, c) => s + c.lessons.length, 0)
  const nDone = live.reduce((s, c) => s + c.lessons.filter(l => done[`${c.id}/${l.id}`]).length, 0)

  return (
    <main className="home">
      <section className="hero" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`) }}>
        <HeroBg />
        <div className="hero-in">
          <div className="hero-copy">
            <span className="eyebrow-pill"><i />{t('For HSC students in Bangladesh', 'বাংলাদেশের HSC শিক্ষার্থীদের জন্য')}</span>
            <h1>
              {t('Learn ICT by playing with', 'ICT শেখো খেলতে খেলতে,')}
              <Rotator words={t('binary|logic gates|HTML|truth tables|2\'s complement', 'বাইনারি দিয়ে|লজিক গেট দিয়ে|HTML দিয়ে|সত্যক সারণি দিয়ে|২ এর পূরক দিয়ে').split('|')} />
            </h1>
            <p className="lede">{t('Every lesson has a working tool. Convert numbers with the full exam working, flip gates and watch the signal flow, write HTML that becomes a website as you type.', 'প্রতিটি পাঠে আছে কাজের টুল। পরীক্ষার মতো পূর্ণ ধাপে সংখ্যা রূপান্তর, গেট চালু করে সিগন্যালের প্রবাহ দেখা, আর HTML লিখতে লিখতেই ওয়েবসাইট।')}</p>
            <div className="hero-cta">
              {lastCh && lastL
                ? <Link className="btn big" to={`/${lastCh.id}/${lastL.id}`} title={t(lastL.en, lastL.bn)}>{t('Continue', 'চালিয়ে যাও')} →</Link>
                : <Link className="btn big" to="/ict">{t('Start new', 'নতুন শুরু করো')} →</Link>}
              <Link className="btn big ghost-light" to="/simulator">{t('Build a website', 'ওয়েবসাইট বানাও')}</Link>
            </div>
            <ul className="checks">
              <li>{t('Free, no login', 'ফ্রি, লগইন লাগে না')}</li>
              <li>{t('Works offline', 'অফলাইনে চলে')}</li>
              <li>বাংলা + English</li>
            </ul>
            {nDone > 0 && <p className="note">{t(`You have finished ${nDone} of ${nLessons} lessons.`, `${bn(nLessons)} টি পাঠের মধ্যে ${bn(nDone)} টি শেষ করেছ।`)}</p>}
          </div>
          <div className="stage">
            <GateCard />
            <HeroToy />
            <TypeCard />
            <span className="fchip c1">25<sub>10</sub> = 11001<sub>2</sub></span>
            <span className="fchip c2">A + A̅ = 1</span>
            <span className="fchip c3"><i />#3D9A78</span>
          </div>
        </div>
        <a href="#chapters" className="scroll-cue" aria-label={t('Scroll to chapters', 'অধ্যায়ে যাও')}><span>{t('Explore chapters', 'অধ্যায়গুলো দেখো')}</span><i /></a>
      </section>

      <section className="facts">
        <div className="wrap facts-in">
          <div><b>{t('6', '৬')}</b><span>{t('chapters of the new syllabus', 'টি অধ্যায়, নতুন সিলেবাস')}</span></div>
          <div><b>{t(String(nLessons), bn(nLessons))}</b><span>{t('lessons with tools, ready now', 'টি পাঠ টুলসহ, এখনই প্রস্তুত')}</span></div>
          <div><b>{t('2', '২')}</b><span>{t('languages: বাংলা and English', 'ভাষা: বাংলা ও English')}</span></div>
          <div><b>{t('0', '০')}</b><span>{t('logins: progress stays on your device', 'লগইন লাগবে না: অগ্রগতি তোমার ডিভাইসেই')}</span></div>
        </div>
      </section>

      <section className="band" id="chapters">
        <div className="wrap">
          <div className="sec-h">
            <h2>{t('Chapters', 'অধ্যায়সমূহ')}</h2>
            <p>{t('In the same order as your textbook. Even the theory chapter is games and experiments.', 'পাঠ্যবইয়ের ক্রম অনুযায়ী সাজানো। তাত্ত্বিক অধ্যায়টিও খেলা আর পরীক্ষায় ভরা।')}</p>
          </div>
          <div className="chaps">{chapters.map(c => <ChapterCard key={c.id} c={c} done={done} />)}</div>
        </div>
      </section>

      <section className="band soft">
        <div className="wrap">
          <div className="sec-h"><h2>{t('What you can do here', 'এখানে যা করতে পারবে')}</h2></div>
          <div className="feats">
            <Link to="/numbers/convert" className="feat">
              <div className="fv fv-steps"><div><span>25</span><span>÷ 2</span><b>1</b></div><div><span>12</span><span>÷ 2</span><b>0</b></div><div><span>6</span><span>÷ 2</span><b>0</b></div><div><span>3</span><span>÷ 2</span><b>1</b></div><div><span>1</span><span>÷ 2</span><b>1</b></div><i>↑ 11001</i></div>
              <h3>{t('See the full working', 'পূর্ণ সমাধান দেখো')}</h3>
              <p>{t('Not just the answer: every division, multiplication and grouping, written the way exams expect.', 'শুধু উত্তর নয়: প্রতিটি ভাগ, গুণ ও গ্রুপিং, পরীক্ষায় যেভাবে লিখতে হয় সেভাবে।')}</p>
            </Link>
            <Link to="/numbers/gates" className="feat">
              <div className="fv fv-gate">
                <svg viewBox="0 0 200 90"><path d="M10 30 H70 M10 60 H70" className="w on" /><path d="M70 15 H100 A30 30 0 0 1 100 75 H70 Z" className="g" /><path d="M130 45 H165" className="w on" /><circle cx="178" cy="45" r="11" className="l" /></svg>
              </div>
              <h3>{t('Flip real logic gates', 'আসল লজিক গেট চালাও')}</h3>
              <p>{t('Type any equation and get its circuit drawn, then switch the inputs and watch the signal flow.', 'যেকোনো সমীকরণ লেখো, সার্কিট আঁকা হয়ে যাবে; ইনপুট বদলে সিগন্যালের প্রবাহ দেখো।')}</p>
            </Link>
            <Link to="/web/tables" className="feat">
              <div className="fv fv-code"><pre>{'<table border="1">\n  <tr><td>ICT</td>\n      <td>A+</td></tr>'}</pre><div className="fv-out"><span>ICT</span><span>A+</span></div></div>
              <h3>{t('Write HTML, see it live', 'HTML লেখো, সাথে সাথে দেখো')}</h3>
              <p>{t('A real code editor beside a live preview, with tasks that tick themselves off when you get them right.', 'লাইভ প্রিভিউর পাশে আসল কোড এডিটর, সঠিক হলে কাজগুলো নিজেই টিক হয়ে যায়।')}</p>
            </Link>
            <Link to="/numbers/practice" className="feat">
              <div className="fv fv-quiz"><b>3F₁₆ = ?₂</b><span className="ok">111111 ✓</span><small>{t('streak 7', 'টানা ৭')}</small></div>
              <h3>{t('Practise without end', 'অসীম অনুশীলন')}</h3>
              <p>{t('Fresh random questions every time, from conversions to gate outputs, with your best streak saved.', 'প্রতিবার নতুন এলোমেলো প্রশ্ন, রূপান্তর থেকে গেটের আউটপুট পর্যন্ত; সেরা ধারা সংরক্ষিত থাকে।')}</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap sim-promo">
          <div className="sp-copy">
            <h2>{t('Your own website, page by page', 'নিজের ওয়েবসাইট, পেজ ধরে ধরে')}</h2>
            <p>{t('The website simulator is a small web studio: several HTML files, a stylesheet, and a pretend browser where your links really move between pages. Start from a college website template and make it yours.', 'ওয়েবসাইট সিমুলেটর একটি ছোট ওয়েব স্টুডিও: একাধিক HTML ফাইল, একটি স্টাইলশিট, আর একটি ব্রাউজার যেখানে তোমার লিংকগুলো সত্যিই পেজ বদলায়। কলেজ ওয়েবসাইটের টেমপ্লেট দিয়ে শুরু করে নিজের মতো সাজাও।')}</p>
            <Link className="btn" to="/simulator">{t('Open the simulator', 'সিমুলেটর খোলো')} →</Link>
            <p className="note">{t('Best on a laptop or desktop.', 'ল্যাপটপ বা ডেস্কটপে সবচেয়ে ভালো।')}</p>
          </div>
          <div className="sp-art" aria-hidden="true">
            <div className="sp-files"><b>📄 index.html</b><span>📄 about.html</span><span>📄 routine.html</span><span>🎨 style.css</span></div>
            <div className="sp-browser">
              <div className="sp-bar"><i /><i /><i /><span>amar-site.com.bd/about.html</span></div>
              <div className="sp-page"><h4>Shapla College</h4><p><u>Home</u> | <u>About</u> | <u>Routine</u></p><div className="sp-img" /><div className="sp-line" /><div className="sp-line s" /></div>
            </div>
          </div>
        </div>
      </section>

      <Install />

      <footer className="foot">
        <div className="wrap foot-in">
          <div><b>HSC ICT</b><p>{t('Free study tools for the HSC ICT syllabus. Content follows the textbook; check with your teacher if anything differs.', 'HSC ICT সিলেবাসের জন্য বিনামূল্যের পড়ার টুল। বিষয়বস্তু পাঠ্যবই অনুসারে; কোথাও ভিন্ন মনে হলে শিক্ষকের সাথে মিলিয়ে নাও।')}</p></div>
          <nav>
            {chapters.filter(c => !c.soon).map(c => <Link key={c.id} to={`/${c.id}`}>{t(c.en, c.bn)}</Link>)}
            <Link to="/simulator">{t('Website simulator', 'ওয়েবসাইট সিমুলেটর')}</Link>
          </nav>
        </div>
      </footer>
    </main>
  )
}

function useTick(ms: number) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const h = setInterval(() => setN(x => x + 1), ms)
    return () => clearInterval(h)
  }, [ms])
  return n
}

function Rotator({ words }: { words: string[] }) {
  const n = useTick(2200)
  const w = words[n % words.length]
  return <span className="rot"><span key={w} className="rot-w">{w}</span></span>
}

const TRACES = [
  'M0 140 H120 L160 100 H340', 'M0 230 H30 L60 260 V430', 'M0 610 H140 L190 660 H380', 'M0 710 H60 V770 H220',
  'M70 0 V60 L110 100 V190', 'M300 800 V730 L340 690 H520',
  'M1440 120 H1300 L1260 80 H1080', 'M1440 270 H1340 L1300 310 H1190 V390', 'M1440 600 H1320 L1280 640 H1120', 'M1440 720 H1360 V780 H1200',
  'M1380 0 V70 L1340 110 V210', 'M1110 800 V740 L1070 700 H900', 'M640 0 V40 H790', 'M720 800 V770 H560'
]
/** Last point of a path made of M, L, H, V commands */
function end(d: string) {
  let x = 0, y = 0
  for (const [, c, args] of d.matchAll(/([MLHV])([^MLHV]*)/g)) {
    const n = args.trim().split(/\s+/).map(Number)
    if (c === 'H') x = n[0]; else if (c === 'V') y = n[0]; else { x = n[0]; y = n[1] }
  }
  return [x, y]
}
const CHIPS = [{ x: 340, y: 86 }, { x: 1034, y: 66 }, { x: 520, y: 676 }, { x: 854, y: 686 }]
const COLS = [{ l: '1.2%', d: 0 }, { l: '4%', d: -9 }, { l: '94.5%', d: -4 }, { l: '97.8%', d: -13 }]
const BITS = '1011001110100101100111010010110101'

function HeroBg() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <i className="blob b1" /><i className="blob b2" /><i className="blob b3" />
      <div className="grid-dots" />
      <div className="grid-dots hot" />
      <svg className="traces" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice">
        {TRACES.map((d, k) => <path key={k} d={d} className="tr" />)}
        {TRACES.map((d, k) => <path key={'p' + k} d={d} pathLength={1000} className="tp" style={{ animationDuration: `${4 + (k % 5)}s`, animationDelay: `${-k * 0.9}s` }} />)}
        {TRACES.map((d, k) => { const [x, y] = end(d); return <circle key={'n' + k} cx={x} cy={y} r="4.5" className="tdot" /> })}
        {CHIPS.map((c, k) => (
          <g key={'c' + k} transform={`translate(${c.x} ${c.y})`} className="chip-ic">
            {[8, 18, 28, 38].map(x => <path key={x} d={`M${x} -6 V0 M${x} 28 V34`} />)}
            <rect width="46" height="28" rx="4" />
            <circle cx="7" cy="7" r="2" />
          </g>
        ))}
      </svg>
      {COLS.map((c, k) => (
        <div key={k} className="bincol" style={{ left: c.l, animationDelay: `${c.d}s` }}>
          {(BITS.slice(k * 3) + BITS).slice(0, 26).split('').map((b, j) => <span key={j}>{b}</span>)}
          {(BITS.slice(k * 3) + BITS).slice(0, 26).split('').map((b, j) => <span key={'r' + j}>{b}</span>)}
        </div>
      ))}
      <div className="spot" />
    </div>
  )
}

function GateCard() {
  const s = useTick(1600) % 4
  const a = s >> 1, b = s & 1, y = a & b
  return (
    <div className="fcard gate-c" aria-hidden="true">
      <div className="fc-h">AND</div>
      <svg viewBox="0 0 170 80">
        <path d="M22 26 H70" className={'hw' + (a ? ' on' : '')} />
        <path d="M22 54 H70" className={'hw' + (b ? ' on' : '')} />
        <path d="M70 10 H95 A30 30 0 0 1 95 70 H70 Z" className={'hg' + (y ? ' on' : '')} />
        <path d="M125 40 H146" className={'hw' + (y ? ' on' : '')} />
        <circle cx="156" cy="40" r="10" className={'hl' + (y ? ' on' : '')} />
        <text x="10" y="31" className="ht">{a}</text><text x="10" y="59" className="ht">{b}</text>
      </svg>
    </div>
  )
}

const TYPE = '<h1>আমার সাইট</h1>'
function TypeCard() {
  const n = useTick(140) % (TYPE.length + 14)
  const shown = TYPE.slice(0, Math.min(n, TYPE.length))
  const done = n >= TYPE.length
  return (
    <div className="fcard type-c" aria-hidden="true">
      <div className="tc-bar"><i /><i /><i /><span>index.html</span></div>
      <code className="tc-code">{shown}<b className="caret" /></code>
      <div className={'tc-out' + (done ? ' show' : '')}>আমার সাইট</div>
    </div>
  )
}

function HeroToy() {
  const t = useT()
  const [bits, setBits] = useState('10110101'.split('').map(Number))
  const n = bits.reduce((a, b) => a * 2 + b, 0)
  return (
    <div className="toy">
      <div className="toy-h">{t('Tap the bits', 'বিটগুলোতে চাপ দাও')}</div>
      <div className="toy-bits">
        {bits.map((b, k) => (
          <button key={k} className={b ? 'on' : ''} onClick={() => setBits(bits.map((x, j) => (j === k ? 1 - x : x)))} aria-label={`bit ${7 - k}`}>
            <b>{b}</b><small>{2 ** (7 - k)}</small>
          </button>
        ))}
      </div>
      <div className="toy-out">
        <div><span>{t('Binary', 'বাইনারি')}</span><b>{bits.join('')}</b></div>
        <div><span>{t('Decimal', 'দশমিক')}</span><b>{n}</b></div>
        <div><span>{t('Octal', 'অক্টাল')}</span><b>{n.toString(8)}</b></div>
        <div><span>{t('Hex', 'হেক্সা')}</span><b>{n.toString(16).toUpperCase()}</b></div>
      </div>
      <p className="toy-sum">{bits.map((b, k) => (b ? 2 ** (7 - k) : 0)).filter(Boolean).join(' + ') || '0'} = <b>{n}</b></p>
      <Link to="/numbers/convert" className="toy-link">{t('See the full working →', 'পূর্ণ সমাধান দেখো →')}</Link>
    </div>
  )
}


function Art({ id }: { id: string }) {
  if (id === 'ict') return (
    <svg viewBox="0 0 240 130">
      <ellipse cx="120" cy="68" rx="92" ry="26" className="a-ln" transform="rotate(-10 120 68)" strokeDasharray="5 6" />
      <circle cx="120" cy="66" r="40" className="a-fill" />
      <path d="M84 52 H156 M80 66 H160 M84 80 H156 M120 26 Q96 66 120 106 Q144 66 120 26" className="a-ln" />
      <g className="a-sat" transform="translate(196 40) rotate(-20)"><rect x="-6" y="-6" width="12" height="12" rx="2" className="a-acc" /><rect x="-22" y="-3" width="13" height="6" className="a-soft" /><rect x="9" y="-3" width="13" height="6" className="a-soft" /></g>
      <circle cx="44" cy="92" r="6" className="a-acc" /><circle cx="150" cy="40" r="4" className="a-acc" />
    </svg>)
  if (id === 'network') return (
    <svg viewBox="0 0 240 130">
      <path d="M120 34 L56 92 M120 34 L184 92 M56 92 H184 M120 34 V100" className="a-ln" />
      {[[120, 34], [56, 92], [184, 92], [120, 100]].map(([x, y], k) => <g key={k}><rect x={x - 14} y={y - 10} width="28" height="20" rx="4" className="a-fill" /><rect x={x - 9} y={y - 5} width="18" height="10" rx="2" className="a-soft" /></g>)}
      <path d="M150 20 a12 12 0 0 1 12 12 M150 10 a22 22 0 0 1 22 22" className="a-ln" />
    </svg>)
  if (id === 'numbers') return (
    <svg viewBox="0 0 240 130">
      {'1011'.split('').map((b, k) => <g key={k}><rect x={36 + k * 44} y="26" width="36" height="46" rx="8" className={b === '1' ? 'a-acc2' : 'a-fill'} /><text x={54 + k * 44} y="58" textAnchor="middle" className="a-txt">{b}</text><text x={54 + k * 44} y="88" textAnchor="middle" className="a-cap">{2 ** (3 - k)}</text></g>)}
      <text x="120" y="116" textAnchor="middle" className="a-txt sm">= 11</text>
    </svg>)
  if (id === 'web') return (
    <svg viewBox="0 0 240 130">
      <rect x="30" y="14" width="180" height="104" rx="10" className="a-fill" />
      <path d="M30 34 H210" className="a-ln" /><circle cx="44" cy="24" r="4" className="a-soft" /><circle cx="56" cy="24" r="4" className="a-soft" /><circle cx="68" cy="24" r="4" className="a-soft" />
      <text x="46" y="62" className="a-code">&lt;h1&gt;</text><rect x="96" y="52" width="80" height="12" rx="4" className="a-acc2" />
      <rect x="46" y="76" width="130" height="8" rx="3" className="a-soft" /><rect x="46" y="92" width="90" height="8" rx="3" className="a-soft" />
    </svg>)
  if (id === 'python') return (
    <svg viewBox="0 0 240 130">
      <rect x="30" y="14" width="180" height="104" rx="10" className="a-fill" />
      <text x="46" y="44" className="a-code">&gt;&gt;&gt; for i in range(3):</text>
      <text x="46" y="64" className="a-code">...     print(i)</text>
      <text x="46" y="88" className="a-code dim">0  1  2</text><rect x="46" y="96" width="10" height="4" className="a-acc" />
    </svg>)
  return (
    <svg viewBox="0 0 240 130">
      <rect x="34" y="18" width="172" height="96" rx="10" className="a-fill" />
      <rect x="34" y="18" width="172" height="22" rx="10" className="a-acc2" />
      {[0, 1, 2].map(r => <g key={r}>{[0, 1, 2].map(c => <rect key={c} x={46 + c * 54} y={50 + r * 20} width="44" height="10" rx="3" className="a-soft" />)}</g>)}
      <g transform="translate(196 104)"><circle r="12" className="a-acc" /><path d="M-4 0 a4 4 0 1 0 0.1 0 M0 0 H7 V4" className="a-key" /></g>
    </svg>)
}

function ChapterCard({ c, done }: { c: Chapter; done: Record<string, boolean> }) {
  const t = useT()
  const n = c.lessons.filter(l => done[`${c.id}/${l.id}`]).length
  const next = c.lessons.find(l => !done[`${c.id}/${l.id}`])
  const pct = c.lessons.length ? n / c.lessons.length : 0
  const body = (
    <>
      <div className="ch-art">
        <span className="ch-no" aria-hidden="true">{t(String(c.no).padStart(2, '0'), bn(c.no).padStart(2, '০'))}</span>
        <Art id={c.id} />
        {c.soon && <span className="ch-soon">{t('Coming soon', 'শীঘ্রই আসছে')}</span>}
        {c.desktop && !c.soon && <span className="ch-dev" title={t('Coding parts need a laptop', 'কোডিং অংশে ল্যাপটপ লাগবে')}>💻 {t('Laptop', 'ল্যাপটপ')}</span>}
      </div>
      <div className="ch-body">
        <span className="cno">{t(`Chapter ${c.no}`, `অধ্যায় ${bn(c.no)}`)}{!c.soon && <> · {t(`${c.lessons.length} lessons`, `${bn(c.lessons.length)}টি পাঠ`)}</>}</span>
        <h3>{t(c.en, c.bn)}</h3>
        <p>{t(c.blurbEn, c.blurbBn)}</p>
        {!c.soon && (
          <div className="ch-foot">
            <div className="ch-prog"><div className="ch-bar"><i style={{ width: `${pct * 100}%` }} /></div><span>{t(`${n}/${c.lessons.length}`, `${bn(n)}/${bn(c.lessons.length)}`)}</span></div>
            <div className="ch-next">
              <span>{next ? (n ? t('Next: ', 'পরের পাঠ: ') : t('Start: ', 'শুরু: ')) + t(next.en, next.bn) : t('All done!', 'সব শেষ!')}</span>
              <b aria-hidden="true">→</b>
            </div>
          </div>
        )}
      </div>
    </>
  )
  const cls = `ch h-${c.id}` + (c.soon ? ' soon' : '')
  return c.soon ? <div className={cls}>{body}</div> : <Link to={next ? `/${c.id}/${next.id}` : `/${c.id}`} className={cls}>{body}</Link>
}

function Install() {
  const t = useT()
  const { can, installed, install } = useInstall()
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent)
  return (
    <section className="band soft">
      <div className="wrap inst">
        <div className="inst-ic"><img src="/icon-192.png" alt="" width={72} height={72} /></div>
        <div>
          <h2>{t('Works without internet', 'ইন্টারনেট ছাড়াও চলে')}</h2>
          <p>{t('Install it like an app. After the first visit, every lesson and tool opens offline: on the bus, during load-shedding, anywhere.', 'অ্যাপের মতো ইনস্টল করে নাও। প্রথমবার খোলার পর প্রতিটি পাঠ ও টুল অফলাইনে চলবে: বাসে, লোডশেডিংয়ে, যেকোনো জায়গায়।')}</p>
          {installed ? <p className="ok">{t('Installed on this device ✓', 'এই ডিভাইসে ইনস্টল করা আছে ✓')}</p>
            : can ? <button className="btn" onClick={install}>{t('Install app', 'অ্যাপ ইনস্টল করো')}</button>
            : <p className="note">{ios ? t('On iPhone: tap Share, then "Add to Home Screen".', 'আইফোনে: Share চাপো, তারপর "Add to Home Screen"।') : t('In Chrome: open the browser menu and choose "Install app" or "Add to Home screen".', 'Chrome এ: ব্রাউজারের মেনু খুলে "Install app" বা "Add to Home screen" বাছাই করো।')}</p>}
        </div>
      </div>
    </section>
  )
}
