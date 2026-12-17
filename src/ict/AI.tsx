import { useMemo, useState } from 'react'
import { T, useT, useLang } from '../lib/i18n'
import { Flips } from './kit'
import { bd } from './kit'

type P = { x: number; y: number; c: 0 | 1 }
const SEED: P[] = [
  { x: 75, y: 80, c: 0 }, { x: 82, y: 70, c: 0 }, { x: 68, y: 88, c: 0 }, { x: 88, y: 84, c: 0 }, { x: 70, y: 66, c: 0 },
  { x: 22, y: 18, c: 1 }, { x: 30, y: 25, c: 1 }, { x: 18, y: 30, c: 1 }, { x: 35, y: 12, c: 1 }, { x: 26, y: 38, c: 1 }
]
const knn = (pts: P[], x: number, y: number, k = 3) => {
  const near = [...pts].map(p => ({ p, d: (p.x - x) ** 2 + (p.y - y) ** 2 })).sort((a, b) => a.d - b.d).slice(0, k)
  const votes = near.filter(n => n.p.c === 0).length
  return { c: (votes * 2 > near.length ? 0 : 1) as 0 | 1, near: near.map(n => n.p) }
}

function Teach() {
  const t = useT()
  const [pts, setPts] = useState<P[]>(SEED)
  const [mode, setMode] = useState<0 | 1 | 2>(2)
  const [test, setTest] = useState<{ x: number; y: number } | null>({ x: 55, y: 60 })
  const names: [string, string][] = [['Mango', 'আম'], ['Lemon', 'লেবু']]
  const grid = useMemo(() => {
    const cells: { x: number; y: number; c: number }[] = []
    if (pts.some(p => p.c === 0) && pts.some(p => p.c === 1))
      for (let gx = 0; gx < 20; gx++) for (let gy = 0; gy < 14; gy++) cells.push({ x: gx * 5, y: gy * (100 / 14), c: knn(pts, gx * 5 + 2.5, gy * (100 / 14) + 3.5).c })
    return cells
  }, [pts])
  const res = test && grid.length ? knn(pts, test.x, test.y) : null
  function click(e: React.MouseEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 100, y = 100 - ((e.clientY - r.top) / r.height) * 100
    if (mode === 2) setTest({ x, y }); else setPts([...pts, { x, y, c: mode }])
  }
  return (
    <div className="tool">
      <div className="tool-h">{t('Teach the machine: mango or lemon?', 'যন্ত্রকে শেখাও: আম না লেবু?')}</div>
      <div className="pills">
        <button aria-pressed={mode === 0} onClick={() => setMode(0)}>+ {t('Add a mango example', 'আমের উদাহরণ যোগ করো')}</button>
        <button aria-pressed={mode === 1} onClick={() => setMode(1)}>+ {t('Add a lemon example', 'লেবুর উদাহরণ যোগ করো')}</button>
        <button aria-pressed={mode === 2} onClick={() => setMode(2)}>? {t('Test a new fruit', 'নতুন ফল পরীক্ষা করো')}</button>
        <button onClick={() => { setPts([]); setTest(null) }}>{t('Forget everything', 'সব ভুলে যাও')}</button>
      </div>
      <div className="teach">
        <svg viewBox="0 0 200 100" onClick={click} className="teach-svg">
          {grid.map((g, k) => <rect key={k} x={g.x * 2} y={100 - g.y - 100 / 14} width="10.2" height={100 / 14} className={g.c ? 'zl' : 'zm'} />)}
          {res && res.near.map((p, k) => <line key={k} x1={test!.x * 2} y1={100 - test!.y} x2={p.x * 2} y2={100 - p.y} className="nl" />)}
          {pts.map((p, k) => <circle key={k} cx={p.x * 2} cy={100 - p.y} r="2.6" className={p.c ? 'pl' : 'pm'} />)}
          {test && <rect x={test.x * 2 - 2.6} y={100 - test.y - 2.6} width="5.2" height="5.2" className="pt" />}
        </svg>
        <span className="ax ax-x">{t('size →', 'আকার →')}</span><span className="ax ax-y">{t('sweetness →', 'মিষ্টতা →')}</span>
      </div>
      <p className="math">{res ? <>{t('The machine says: ', 'যন্ত্রের উত্তর: ')}<span className="hl">{t(names[res.c][0], names[res.c][1])}</span> <span className="arrow">{t('(it looked at the 3 nearest examples)', '(সবচেয়ে কাছের ৩টি উদাহরণ দেখে)')}</span></> : t('Give it at least one example of each fruit.', 'প্রতিটি ফলের অন্তত একটি উদাহরণ দাও।')}</p>
      <p className="note">{t('The coloured background is what the machine has learned. Add wrong examples and watch it get confused: an AI is only as good as its data.', 'রঙিন পটভূমি হলো যন্ত্র যা শিখেছে। ভুল উদাহরণ দিয়ে দেখো সে কীভাবে বিভ্রান্ত হয়: AI তার ডেটার মতোই ভালো।')}</p>
    </div>
  )
}

const CORPUS = {
  en: ['I like to learn ICT', 'I like to play cricket', 'I like to eat mango', 'we like to learn coding', 'students like to learn new things', 'I want to learn coding', 'I want to play football', 'we want to eat rice', 'I love my country', 'I love to read books', 'I love to play cricket', 'we love our school', 'my country is Bangladesh', 'my school is very big'],
  bn: ['আমি ভাত খেতে ভালোবাসি', 'আমি বই পড়তে ভালোবাসি', 'আমি ক্রিকেট খেলতে ভালোবাসি', 'আমি ICT শিখতে চাই', 'আমি কোডিং শিখতে চাই', 'আমরা ক্রিকেট খেলতে চাই', 'আমরা নতুন কিছু শিখতে চাই', 'আমার দেশ বাংলাদেশ', 'আমার স্কুল অনেক সুন্দর', 'আমার স্কুল অনেক বড়', 'আমি বাংলাদেশকে ভালোবাসি', 'আমরা দেশকে ভালোবাসি']
}

function NextWord() {
  const t = useT()
  const { lang } = useLang()
  const model = useMemo(() => {
    const m = new Map<string, Map<string, number>>()
    for (const s of CORPUS[lang]) {
      const w = ['^', ...s.split(' '), '.']
      for (let i = 0; i < w.length - 1; i++) { const k = w[i]; if (!m.has(k)) m.set(k, new Map()); m.get(k)!.set(w[i + 1], (m.get(k)!.get(w[i + 1]) ?? 0) + 1) }
    }
    return m
  }, [lang])
  const [words, setWords] = useState<string[]>([])
  const last = words.length ? words[words.length - 1] : '^'
  const nxt = [...(model.get(last) ?? new Map()).entries()].sort((a, b) => b[1] - a[1])
  const total = nxt.reduce((s, [, c]) => s + c, 0)
  const ended = last === '.'
  return (
    <div className="tool">
      <div className="tool-h">{t('How ChatGPT writes: guess the next word', 'ChatGPT কীভাবে লেখে: পরের শব্দ অনুমান')}</div>
      <div className="nw-sent">{words.length ? words.join(' ').replace(' .', '.') : <span className="note">{t('Pick a first word…', 'প্রথম শব্দ বাছাই করো…')}</span>}{!ended && <b className="caret" />}</div>
      {!ended ? (
        <div className="nw-opts">
          {nxt.slice(0, 4).map(([w, c]) => (
            <button key={w} onClick={() => setWords([...words, w])}>
              <span>{w === '.' ? t('(end)', '(শেষ)') : w}</span>
              <i style={{ width: `${(c / total) * 100}%` }} /><small>{Math.round((c / total) * 100)}%</small>
            </button>
          ))}
        </div>
      ) : <p className="verdict yes">{t('Sentence finished.', 'বাক্য সম্পূর্ণ।')}</p>}
      <div className="row">
        {!ended && nxt.length > 0 && <button className="btn" onClick={() => setWords([...words, nxt[0][0]])}>{t('Let the AI choose', 'AI কে বাছাই করতে দাও')}</button>}
        <button className="btn ghost" onClick={() => setWords([])}>{t('Start again', 'আবার শুরু')}</button>
      </div>
      <p className="note">{t(`This toy learned from only ${CORPUS[lang].length} sentences. ChatGPT (OpenAI, 2022) is a large language model that does the same thing, picking a likely next word again and again, but it learned from a huge amount of text, so its guesses are far better.`, `এই খেলনাটি মাত্র ${bd(CORPUS[lang].length)}টি বাক্য থেকে শিখেছে। ChatGPT (OpenAI, ২০২২) একটি বৃহৎ ভাষা মডেল (LLM), এটিও বারবার সম্ভাব্য পরের শব্দ বেছে নেয়, তবে বিপুল পরিমাণ লেখা থেকে শিখেছে বলে তার অনুমান অনেক ভালো।`)}</p>
    </div>
  )
}

export default function AI() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Artificial intelligence (AI)</b> is the ability of a computer to do things that need human intelligence: learning, reasoning, understanding language, recognising faces. John McCarthy coined the term in 1956. Most modern AI uses <b>machine learning</b>: instead of being given rules, it learns patterns from examples. The trained result is called an <b>AI model</b>.</p>}
         bn={<p className="lede"><b>কৃত্রিম বুদ্ধিমত্তা (AI)</b> হলো কম্পিউটারের এমন সক্ষমতা যা দিয়ে সে মানুষের বুদ্ধি লাগে এমন কাজ করে: শেখা, যুক্তি, ভাষা বোঝা, চেহারা চেনা। ১৯৫৬ সালে জন ম্যাকার্থি এই শব্দটি প্রথম ব্যবহার করেন। আধুনিক AI বেশিরভাগই <b>মেশিন লার্নিং</b> ব্যবহার করে: নিয়ম বলে না দিয়ে উদাহরণ থেকে প্যাটার্ন শেখে। প্রশিক্ষণের ফলে তৈরি প্রোগ্রামকে <b>AI মডেল</b> বলে।</p>} />
      <Teach />
      <h2>ChatGPT</h2>
      <NextWord />
      <h2>{t('AI around you', 'তোমার চারপাশে AI')}</h2>
      <Flips items={[
        { icon: '🗣️', t: ['Voice assistants', 'ভয়েস অ্যাসিস্ট্যান্ট'], d: ['Google Assistant and Siri understand speech and answer.', 'গুগল অ্যাসিস্ট্যান্ট ও সিরি কথা বুঝে উত্তর দেয়।'] },
        { icon: '🌐', t: ['Translation', 'অনুবাদ'], d: ['Google Translate turns English into Bangla and back.', 'গুগল ট্রান্সলেট ইংরেজি থেকে বাংলায় এবং উল্টোভাবে অনুবাদ করে।'] },
        { icon: '🙂', t: ['Face recognition', 'চেহারা শনাক্তকরণ'], d: ['Phones unlock with your face; photos are sorted by person.', 'চেহারা দেখে ফোন আনলক; ছবি ব্যক্তি অনুযায়ী সাজানো।'] },
        { icon: '🩺', t: ['Medical diagnosis', 'রোগ নির্ণয়'], d: ['AI spots diseases in X-rays and scans.', 'AI এক্স-রে ও স্ক্যান থেকে রোগ শনাক্ত করে।'] },
        { icon: '🚗', t: ['Self-driving cars', 'চালকবিহীন গাড়ি'], d: ['Cameras and AI steer, brake and avoid obstacles.', 'ক্যামেরা ও AI দিয়ে গাড়ি চালানো, ব্রেক ও বাধা এড়ানো।'] },
        { icon: '▶️', t: ['Recommendations', 'সুপারিশ'], d: ['YouTube and Facebook choose what to show you next.', 'ইউটিউব ও ফেসবুক ঠিক করে পরের কী দেখাবে।'] }
      ]} />
      <T en={<>
        <h2>Big data</h2>
        <p>Data sets so large and fast-changing that ordinary software cannot handle them: every post, search, payment and sensor reading. Companies and governments analyse big data to find patterns. It is described by three Vs:</p>
      </>} bn={<>
        <h2>বিগ ডেটা</h2>
        <p>এত বিশাল ও দ্রুত পরিবর্তনশীল ডেটা যে সাধারণ সফটওয়্যার দিয়ে সামলানো যায় না: প্রতিটি পোস্ট, সার্চ, লেনদেন ও সেন্সরের তথ্য। প্রতিষ্ঠান ও সরকার প্যাটার্ন খুঁজতে বিগ ডেটা বিশ্লেষণ করে। একে তিনটি V দিয়ে বোঝানো হয়:</p>
      </>} />
      <div className="meth3">
        <div className="box"><h3>Volume</h3><p>{t('Huge amount (terabytes, petabytes).', 'বিশাল পরিমাণ (টেরাবাইট, পেটাবাইট)।')}</p></div>
        <div className="box"><h3>Velocity</h3><p>{t('Created and changing very fast.', 'অত্যন্ত দ্রুত তৈরি ও পরিবর্তিত হয়।')}</p></div>
        <div className="box"><h3>Variety</h3><p>{t('Many kinds: text, photos, video, locations.', 'নানা ধরন: লেখা, ছবি, ভিডিও, অবস্থান।')}</p></div>
      </div>
      <T en={<>
        <h2>Software engineering</h2>
        <p>The planned, step-by-step way of building reliable software, like engineering a bridge. These steps are called the software development life cycle (SDLC):</p>
      </>} bn={<>
        <h2>সফটওয়্যার ইঞ্জিনিয়ারিং</h2>
        <p>সেতু তৈরির মতো পরিকল্পিত, ধাপে ধাপে নির্ভরযোগ্য সফটওয়্যার তৈরির পদ্ধতি। এই ধাপগুলোকে সফটওয়্যার ডেভেলপমেন্ট লাইফ সাইকেল (SDLC) বলে:</p>
      </>} />
      <div className="flow six">{[['Requirements', 'প্রয়োজন বিশ্লেষণ'], ['Design', 'ডিজাইন'], ['Coding', 'কোডিং'], ['Testing', 'পরীক্ষা'], ['Deployment', 'বাস্তবায়ন'], ['Maintenance', 'রক্ষণাবেক্ষণ']].map(([a, b], k) => <div key={k}><span>{k + 1}</span><b>{t(a, b)}</b></div>)}</div>
    </>
  )
}
