import { useMemo, useState } from 'react'
import { T, useT } from '../lib/i18n'
import { Flips, SortGame } from './kit'
import { bd } from './kit'

type FP = 0 | 1 | 2 | 3
/** Drawn fingerprint: 0 whorl, 1 arch, 2 loop, 3 tented arch; seed adds wobble and minutiae */
function Print({ seed, type, size = 120 }: { seed: number; type: FP; size?: number }) {
  const paths = useMemo(() => {
    let s = seed
    const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
    const out: string[] = []
    for (let i = 1; i <= 12; i++) {
      const j = (r() - 0.5) * 2.5
      if (type === 0) out.push(`M${50 - i * 3.3} 52 A${i * 3.3} ${i * 4 + j} 0 1 1 ${50 + i * 3.3} 52 A${i * 3.3} ${i * 4 - j} 0 1 1 ${50 - i * 3.3} 52`)
      else if (type === 1) out.push(`M5 ${96 - i * 6.5 + j} Q50 ${80 - i * 7.5 - j} 95 ${96 - i * 6.5 + j}`)
      else if (type === 2) { const x1 = 44 - i * 3, x2 = 56 + i * 3, top = 44 - i * 3.2 + j; out.push(`M${x1} 100 V54 Q${x1} ${top} 50 ${top} Q${x2} ${top} ${x2} 54 V100`) }
      else out.push(`M5 ${100 - i * 6 + j} Q30 ${90 - i * 6} 50 ${62 - i * 4.5 - j} Q70 ${90 - i * 6} 95 ${100 - i * 6 + j}`)
    }
    return { out, dots: [0, 1, 2].map(() => [28 + r() * 44, 28 + r() * 48]) }
  }, [seed, type])
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="fp">
      <defs><clipPath id={`fpc${seed}`}><ellipse cx="50" cy="52" rx="38" ry="46" /></clipPath></defs>
      <ellipse cx="50" cy="52" rx="38" ry="46" className="fp-bg" />
      <g clipPath={`url(#fpc${seed})`}>{paths.out.map((d, k) => <path key={k} d={d} />)}{paths.dots.map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.6" className="fp-gap" />)}</g>
    </svg>
  )
}

const PEOPLE: { n: [string, string]; seed: number; type: FP }[] = [
  { n: ['Rina', 'রিনা'], seed: 11, type: 0 }, { n: ['Karim', 'করিম'], seed: 47, type: 2 }, { n: ['Nusrat', 'নুসরাত'], seed: 61, type: 0 },
  { n: ['Sadia', 'সাদিয়া'], seed: 83, type: 1 }, { n: ['Tanvir', 'তানভীর'], seed: 129, type: 3 }
]

function Match() {
  const t = useT()
  const [round, setRound] = useState(0)
  const target = PEOPLE[(round * 3 + 1) % PEOPLE.length]
  void round
  const [pick, setPick] = useState<number | null>(null)
  return (
    <div className="tool">
      <div className="tool-h">{t('Be the scanner: whose fingerprint is this?', 'তুমিই স্ক্যানার: এটা কার আঙুলের ছাপ?')}</div>
      <div className="fpm">
        <div className="fp-scan"><Print seed={target.seed} type={target.type} size={160} /><i className="scanline" /><small>{t('Scanned at the door', 'দরজায় স্ক্যান করা ছাপ')}</small></div>
        <div className="fp-db">
          {PEOPLE.map((p, k) => (
            <button key={k} disabled={pick !== null} className={pick === null ? '' : p === target ? 'good' : k === pick ? 'bad' : 'dim'} onClick={() => setPick(k)}>
              <Print seed={p.seed} type={p.type} size={84} /><b>{t(p.n[0], p.n[1])}</b>
            </button>
          ))}
        </div>
      </div>
      {pick !== null && <p className={'verdict ' + (PEOPLE[pick] === target ? 'yes' : 'no')}>{PEOPLE[pick] === target
        ? t(`Access granted. Welcome, ${target.n[0]}! You matched the ridge pattern and the small breaks (minutiae).`, `প্রবেশ অনুমোদিত। স্বাগতম, ${target.n[1]}! তুমি রেখার নকশা ও ছোট ভাঙনগুলো (মিনিশিয়া) মিলিয়েছ।`)
        : t('Access denied. Look at the ridge shape first, then at the gaps in the lines.', 'প্রবেশ নিষেধ। আগে রেখার আকৃতি দেখো, তারপর রেখার ফাঁকগুলো।')}
        {' '}<button className="btn small" onClick={() => { setRound(round + 1); setPick(null) }}>{t('Next person', 'পরের জন')} →</button></p>}
      <p className="note">{t('A real scanner does the same: it finds the ridge endings and splits (minutiae) and compares them with the stored template. Two people never have the same pattern.', 'আসল স্ক্যানারও তাই করে: রেখার শেষ ও বিভাজন বিন্দু (মিনিশিয়া) খুঁজে সংরক্ষিত টেমপ্লেটের সাথে মেলায়। দুজন মানুষের ছাপ কখনো এক হয় না।')}</p>
    </div>
  )
}

const DNA = 'ATGCGTACGTTAGCCGATAGCTTACGATCGGATCCATGCAATTGCGTACGGATCCTAGCTAGGCAT'
const BASE_C: Record<string, string> = { A: 'ba', T: 'bt', G: 'bg', C: 'bc' }

function DnaSearch() {
  const t = useT()
  const [q, setQ] = useState('GGATCC')
  const pat = q.toUpperCase().replace(/[^ATGC]/g, '')
  const hits = useMemo(() => {
    const h = new Set<number>(); let n = 0
    if (pat.length >= 2) for (let i = 0; i + pat.length <= DNA.length; i++) if (DNA.startsWith(pat, i)) { n++; for (let j = 0; j < pat.length; j++) h.add(i + j) }
    return { h, n }
  }, [pat])
  return (
    <div className="tool">
      <div className="tool-h">{t('Bioinformatics: search a DNA sequence', 'বায়োইনফরমেটিক্স: DNA সিকোয়েন্সে খোঁজ')}</div>
      <div className="dna">{DNA.split('').map((b, k) => <span key={k} className={BASE_C[b] + (hits.h.has(k) ? ' hit' : '')}>{b}</span>)}</div>
      <div className="row">
        <label className="fld"><span>{t('Pattern', 'প্যাটার্ন')}</span><input value={q} onChange={e => setQ(e.target.value)} maxLength={12} spellCheck={false} /></label>
        <span className="math">{t(`Found ${hits.n} time(s)`, `${bd(hits.n)} বার পাওয়া গেছে`)}</span>
      </div>
      <div className="pills" style={{ marginTop: 8 }}>{['GGATCC', 'ATG', 'TAG', 'CGTACG'].map(p => <button key={p} aria-pressed={pat === p} onClick={() => setQ(p)}>{p}</button>)}</div>
      <p className="note">{t('DNA is written with 4 letters: A, T, G, C. Human DNA has about 3 billion of them, far too many to read by hand, so computers search, compare and store them. That is bioinformatics: biology + computer science.', 'DNA লেখা হয় ৪টি অক্ষরে: A, T, G, C। মানুষের DNA তে প্রায় ৩০০ কোটি অক্ষর, হাতে পড়া অসম্ভব, তাই কম্পিউটার খোঁজে, তুলনা করে ও সংরক্ষণ করে। এটিই বায়োইনফরমেটিক্স: জীববিজ্ঞান + কম্পিউটার বিজ্ঞান।')}</p>
    </div>
  )
}

const PLASMID = 'TTAGCAGGATCCTTACGA'
const GENE = 'ATGAAACCCGGG'

function GeneLab() {
  const t = useT()
  const [step, setStep] = useState(0)
  const cut = PLASMID.indexOf('GGATCC') + 1
  const seq = step === 0 ? [PLASMID] : step === 1 ? [PLASMID.slice(0, cut), PLASMID.slice(cut)] : [PLASMID.slice(0, cut), GENE, PLASMID.slice(cut)]
  const steps: [string, string][] = [['Cut with an enzyme', 'এনজাইম দিয়ে কাটো'], ['Insert the useful gene', 'দরকারি জিন বসাও'], ['Bacteria copy it', 'ব্যাকটেরিয়া কপি করে']]
  return (
    <div className="tool">
      <div className="tool-h">{t('Genetic engineering: make insulin-making bacteria', 'জেনেটিক ইঞ্জিনিয়ারিং: ইনসুলিন তৈরির ব্যাকটেরিয়া')}</div>
      <div className="gene">
        {seq.map((s, k) => <span key={k} className={'gpart' + (s === GENE ? ' new' : '')}>{s.split('').map((b, j) => <i key={j} className={BASE_C[b]}>{b}</i>)}</span>)}
      </div>
      {step === 3 && <div className="cells">{Array.from({ length: 12 }, (_, k) => <span key={k} style={{ animationDelay: `${k * 0.08}s` }}>🦠</span>)}</div>}
      <div className="row">
        {steps.map((s, k) => <button key={k} className="btn" disabled={step !== k} onClick={() => setStep(k + 1)}>{k + 1}. {t(s[0], s[1])}</button>)}
        <button className="btn ghost" onClick={() => setStep(0)}>{t('Reset', 'রিসেট')}</button>
      </div>
      <p className="note">{[
        t('This is a plasmid, a small ring of DNA inside a bacterium.', 'এটি প্লাজমিড, ব্যাকটেরিয়ার ভেতরের ছোট বৃত্তাকার DNA।'),
        t('A restriction enzyme cuts the DNA exactly at GGATCC.', 'রেস্ট্রিকশন এনজাইম ঠিক GGATCC স্থানে DNA কাটে।'),
        t('The human insulin gene (green) is joined in. This is recombinant DNA.', 'মানুষের ইনসুলিন জিন (সবুজ) জোড়া লাগানো হলো। একে রিকম্বিন্যান্ট DNA বলে।'),
        t('The bacteria multiply and every copy makes insulin for diabetes patients.', 'ব্যাকটেরিয়া বংশবৃদ্ধি করে, প্রতিটি কপি ডায়াবেটিস রোগীর জন্য ইনসুলিন তৈরি করে।')
      ][step]}</p>
    </div>
  )
}

export default function Bio() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Biometrics</b> identifies a person by measuring a unique body feature or behaviour. Unlike a password, you cannot forget it or lend it. It is used in attendance machines, phone locks, passports and SIM registration in Bangladesh.</p>}
         bn={<p className="lede">শরীরের অনন্য বৈশিষ্ট্য বা আচরণ পরিমাপ করে মানুষ শনাক্ত করার পদ্ধতিকে <b>বায়োমেট্রিক্স</b> বলে। পাসওয়ার্ডের মতো একে ভোলা বা ধার দেওয়া যায় না। হাজিরা মেশিন, ফোন লক, পাসপোর্ট এবং বাংলাদেশে সিম নিবন্ধনে এটি ব্যবহৃত হয়।</p>} />
      <Match />
      <h2>{t('Kinds of biometrics', 'বায়োমেট্রিক্সের ধরন')}</h2>
      <SortGame bins={[['Physical', 'শারীরিক'], ['Behavioural', 'আচরণগত']]} items={[
        { t: ['Fingerprint', 'আঙুলের ছাপ'], bin: 0, why: ['Ridge pattern of the finger.', 'আঙুলের রেখার নকশা।'] },
        { t: ['Voice', 'কণ্ঠস্বর'], bin: 1, why: ['How you speak.', 'তুমি কীভাবে কথা বলো।'] },
        { t: ['Face', 'মুখমণ্ডল'], bin: 0, why: ['Distances between eyes, nose, mouth.', 'চোখ, নাক, মুখের দূরত্ব।'] },
        { t: ['Signature', 'স্বাক্ষর'], bin: 1, why: ['Speed and pressure of writing.', 'লেখার গতি ও চাপ।'] },
        { t: ['Iris / retina', 'আইরিশ / রেটিনা'], bin: 0, why: ['Patterns in the eye.', 'চোখের নকশা।'] },
        { t: ['Typing rhythm', 'টাইপিং ছন্দ'], bin: 1, why: ['Timing between key presses.', 'কী চাপার সময়ের ব্যবধান।'] },
        { t: ['Hand geometry', 'হাতের জ্যামিতি'], bin: 0, why: ['Shape and size of the hand.', 'হাতের আকার ও মাপ।'] },
        { t: ['DNA', 'ডিএনএ'], bin: 0, why: ['Genetic code.', 'জিনগত কোড।'] }
      ]} />
      <T en={<>
        <h2>Bioinformatics</h2>
        <p>Using computers, databases and algorithms to store and analyse biological data such as DNA and protein sequences. It helps find disease genes, design medicines and study evolution.</p>
      </>} bn={<>
        <h2>বায়োইনফরমেটিক্স</h2>
        <p>কম্পিউটার, ডেটাবেজ ও অ্যালগরিদম দিয়ে DNA ও প্রোটিন সিকোয়েন্সের মতো জৈবিক ডেটা সংরক্ষণ ও বিশ্লেষণ। এটি রোগের জিন খুঁজতে, ওষুধ তৈরিতে এবং বিবর্তন বুঝতে সাহায্য করে।</p>
      </>} />
      <DnaSearch />
      <T en={<>
        <h2>Genetic engineering</h2>
        <p>Changing an organism's DNA on purpose: cutting out, adding or editing genes so the organism gets a new useful trait.</p>
      </>} bn={<>
        <h2>জেনেটিক ইঞ্জিনিয়ারিং</h2>
        <p>ইচ্ছাকৃতভাবে কোনো জীবের DNA পরিবর্তন: জিন কেটে বাদ দেওয়া, যোগ করা বা সম্পাদনা করা, যাতে জীবটি নতুন উপকারী বৈশিষ্ট্য পায়।</p>
      </>} />
      <GeneLab />
      <Flips items={[
        { icon: '💉', t: ['Medicine', 'চিকিৎসা'], d: ['Insulin, vaccines and growth hormone made by engineered bacteria.', 'পরিবর্তিত ব্যাকটেরিয়া দিয়ে ইনসুলিন, টিকা ও গ্রোথ হরমোন তৈরি।'] },
        { icon: '🍆', t: ['Agriculture', 'কৃষি'], d: ['Bt brinjal in Bangladesh resists insects, so farmers use less pesticide.', 'বাংলাদেশের বিটি বেগুন পোকা প্রতিরোধী, তাই কৃষকরা কম কীটনাশক ব্যবহার করেন।'] },
        { icon: '🍚', t: ['Golden rice', 'গোল্ডেন রাইস'], d: ['Rice engineered to contain vitamin A.', 'ভিটামিন এ যুক্ত করে তৈরি ধান।'] },
        { icon: '🕵️', t: ['Forensics', 'ফরেনসিক'], d: ['DNA tests identify criminals and parents.', 'DNA পরীক্ষায় অপরাধী ও পিতা-মাতা শনাক্ত।'] },
        { icon: '⚠️', t: ['Concerns', 'উদ্বেগ'], d: ['Unknown long-term effects on health and nature; ethical questions about changing life.', 'স্বাস্থ্য ও প্রকৃতিতে অজানা দীর্ঘমেয়াদি প্রভাব; জীবন পরিবর্তনের নৈতিক প্রশ্ন।'] }
      ]} />
    </>
  )
}
