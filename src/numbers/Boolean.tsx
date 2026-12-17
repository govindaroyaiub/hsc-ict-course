import { useMemo, useState } from 'react'
import { T, useT } from '../lib/i18n'
import { evaluate, parse, rows, show, vars, type Ast } from '../lib/logic'
import { TruthTable } from '../components/TruthTable'

const LAWS: { en: string; bn: string; l: string; r: string }[] = [
  { en: 'Identity', bn: 'অভেদ', l: 'A+0', r: 'A' }, { en: 'Identity', bn: 'অভেদ', l: 'A.1', r: 'A' },
  { en: 'Null (dominance)', bn: 'শূন্য/প্রাধান্য', l: 'A+1', r: '1' }, { en: 'Null (dominance)', bn: 'শূন্য/প্রাধান্য', l: 'A.0', r: '0' },
  { en: 'Idempotent', bn: 'স্বকীয়তা', l: 'A+A', r: 'A' }, { en: 'Idempotent', bn: 'স্বকীয়তা', l: 'A.A', r: 'A' },
  { en: 'Complement', bn: 'পূরক', l: "A+A'", r: '1' }, { en: 'Complement', bn: 'পূরক', l: "A.A'", r: '0' },
  { en: 'Double complement', bn: 'দ্বৈত পূরক', l: "A''", r: 'A' },
  { en: 'Commutative', bn: 'বিনিময়', l: 'A+B', r: 'B+A' }, { en: 'Commutative', bn: 'বিনিময়', l: 'A.B', r: 'B.A' },
  { en: 'Associative', bn: 'সংযোগ', l: 'A+(B+C)', r: '(A+B)+C' }, { en: 'Associative', bn: 'সংযোগ', l: 'A.(B.C)', r: '(A.B).C' },
  { en: 'Distributive', bn: 'বণ্টন', l: 'A.(B+C)', r: 'A.B+A.C' }, { en: 'Distributive', bn: 'বণ্টন', l: 'A+B.C', r: '(A+B).(A+C)' },
  { en: 'Absorption', bn: 'শোষণ', l: 'A+A.B', r: 'A' }, { en: 'Absorption', bn: 'শোষণ', l: 'A.(A+B)', r: 'A' },
  { en: 'Redundancy', bn: 'অপ্রয়োজনীয় পদ', l: "A+A'.B", r: 'A+B' },
  { en: "De Morgan's 1st", bn: 'ডি-মরগানের ১ম', l: "(A+B)'", r: "A'.B'" }, { en: "De Morgan's 2nd", bn: 'ডি-মরগানের ২য়', l: "(A.B)'", r: "A'+B'" }
]

function useEq(l: string, r: string) {
  return useMemo(() => {
    try {
      const a = parse(l), b = parse(r)
      const vs = [...new Set([...vars(a), ...vars(b)])].sort()
      const same = rows(vs).every(e => evaluate(a, e) === evaluate(b, e))
      return { a, b, vs: vs.length ? vs : ['A'], same, err: '' }
    } catch (e) { return { err: (e as Error).message } as { err: string; a?: Ast; b?: Ast; vs?: string[]; same?: boolean } }
  }, [l, r])
}

export default function BooleanLesson() {
  const t = useT()
  const [pick, setPick] = useState(18)
  const law = LAWS[pick]
  const eq = useEq(law.l, law.r)
  const [l, setL] = useState("A.B+A.B'")
  const [r, setR] = useState('A')
  const mine = useEq(l, r)

  return (
    <>
      <T en={<>
        <p className="lede">Boolean algebra, from George Boole (1854), works with only two values: 1 (true) and 0 (false). Digital circuits are built on it.</p>
        <div className="meth3">
          <div className="box"><h3>OR ( + )</h3><div className="ex">0+0 = 0<br />0+1 = 1<br />1+0 = 1<br />1+1 = 1</div></div>
          <div className="box"><h3>AND ( . )</h3><div className="ex">0.0 = 0<br />0.1 = 0<br />1.0 = 0<br />1.1 = 1</div></div>
          <div className="box"><h3>NOT ( Ā or A' )</h3><div className="ex">0' = 1<br />1' = 0</div></div>
        </div>
        <p className="note">Note 1+1 = 1 in Boolean OR. It is not binary addition.</p>
      </>} bn={<>
        <p className="lede">জর্জ বুল (১৮৫৪) প্রবর্তিত বুলিয়ান অ্যালজেবরায় মাত্র দুটি মান: 1 (সত্য) ও 0 (মিথ্যা)। ডিজিটাল সার্কিট এর উপর ভিত্তি করেই তৈরি।</p>
        <div className="meth3">
          <div className="box"><h3>OR ( + ) বা যৌক্তিক যোগ</h3><div className="ex">0+0 = 0<br />0+1 = 1<br />1+0 = 1<br />1+1 = 1</div></div>
          <div className="box"><h3>AND ( . ) বা যৌক্তিক গুণ</h3><div className="ex">0.0 = 0<br />0.1 = 0<br />1.0 = 0<br />1.1 = 1</div></div>
          <div className="box"><h3>NOT ( Ā বা A' ) বা পূরক</h3><div className="ex">0' = 1<br />1' = 0</div></div>
        </div>
        <p className="note">বুলিয়ান OR এ 1+1 = 1। এটি বাইনারি যোগ নয়।</p>
      </>} />

      <h2>{t('Theorems: tap one to prove it with a truth table', 'উপপাদ্য: যেকোনোটিতে চাপ দিয়ে সত্যক সারণিতে প্রমাণ দেখো')}</h2>
      <div className="law">
        {LAWS.map((x, k) => (
          <button key={k} aria-pressed={k === pick} onClick={() => setPick(k)}>
            <b>{t(x.en, x.bn)}</b><span className="m">{show(parse(x.l))} = {show(parse(x.r))}</span>
          </button>
        ))}
      </div>
      {eq.a && eq.b && (
        <div className="tool">
          <div className="tool-h">{t('Proof by truth table', 'সত্যক সারণির মাধ্যমে প্রমাণ')}: {show(eq.a)} = {show(eq.b)}</div>
          <TruthTable vs={eq.vs!} cols={[{ label: show(eq.a), f: e => evaluate(eq.a!, e), strong: true }, { label: show(eq.b), f: e => evaluate(eq.b!, e), strong: true }]} />
          <p className="verdict yes">{t('Both columns match in every row, so the two sides are equal.', 'প্রতিটি সারিতে দুই কলাম মিলে গেছে, তাই উভয় পক্ষ সমান।')}</p>
        </div>
      )}

      <T en={<>
        <h2>De Morgan's theorems</h2>
        <p><b>1st:</b> the complement of a sum equals the product of the complements: (A+B)' = A'.B'.<br /><b>2nd:</b> the complement of a product equals the sum of the complements: (A.B)' = A' + B'.</p>
        <div className="tip">Rule of thumb: break the bar, change the sign (+ ↔ .).</div>
        <h2>Simplifying step by step</h2>
      </>} bn={<>
        <h2>ডি-মরগানের উপপাদ্য</h2>
        <p><b>১ম:</b> যোগফলের পূরক = পূরকগুলোর গুণফল: (A+B)' = A'.B'।<br /><b>২য়:</b> গুণফলের পূরক = পূরকগুলোর যোগফল: (A.B)' = A' + B'।</p>
        <div className="tip">মনে রাখার উপায়: বার ভাঙো, চিহ্ন বদলাও (+ ↔ .)।</div>
        <h2>ধাপে ধাপে সরলীকরণ</h2>
      </>} />
      <div className="meth3">
        <div className="ex">AB + AB̅<br />= A(B + B̅)<br />= A.1<br />= <b>A</b></div>
        <div className="ex">A + AB<br />= A(1 + B)<br />= A.1<br />= <b>A</b></div>
        <div className="ex">(A+B)(A+C)<br />= AA + AC + AB + BC<br />= A + AC + AB + BC<br />= A(1 + C + B) + BC<br />= <b>A + BC</b></div>
      </div>

      <div className="tool">
        <div className="tool-h">{t('Check your own simplification', 'নিজের সরলীকরণ যাচাই করো')}</div>
        <p className="note">{t("Write NOT as A' , AND as . or AB, OR as +.", "NOT লেখো A' দিয়ে, AND লেখো . বা AB, OR লেখো + দিয়ে।")}</p>
        <div className="grid2">
          <div><label className="f" htmlFor="bl-l">{t('Original', 'মূল রাশি')}</label><input id="bl-l" className="exin" type="text" value={l} onChange={e => setL(e.target.value)} /></div>
          <div><label className="f" htmlFor="bl-r">{t('Your answer', 'তোমার উত্তর')}</label><input id="bl-r" className="exin" type="text" value={r} onChange={e => setR(e.target.value)} /></div>
        </div>
        {mine.err ? <p className="err">{t('Cannot read that: ', 'বুঝতে পারছি না: ') + mine.err}</p> : (
          <>
            <p className={'verdict ' + (mine.same ? 'yes' : 'no')}>{mine.same ? t('Equal: your simplification is correct.', 'সমান: তোমার সরলীকরণ সঠিক।') : t('Not equal: the highlighted columns differ somewhere.', 'সমান নয়: কোনো সারিতে কলাম দুটি আলাদা।')}</p>
            <TruthTable vs={mine.vs!} cols={[{ label: show(mine.a!), f: e => evaluate(mine.a!, e), strong: true }, { label: show(mine.b!), f: e => evaluate(mine.b!, e), strong: true }]} />
          </>
        )}
      </div>
    </>
  )
}
