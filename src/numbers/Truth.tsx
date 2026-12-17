import { useMemo, useState } from 'react'
import { T, useT } from '../lib/i18n'
import { evaluate, minimize, parse, pos, rows, show, sop, vars, type Ast } from '../lib/logic'
import { TruthTable, type Col } from '../components/TruthTable'

/** Sub-expressions in evaluation order, for intermediate columns */
function subs(a: Ast, out: Ast[] = []): Ast[] {
  if (a.k === 'not') subs(a.a, out)
  else if (a.k === 'and' || a.k === 'or' || a.k === 'xor') a.xs.forEach(x => subs(x, out))
  if (a.k !== 'var' && a.k !== 'const' && !out.some(o => show(o) === show(a))) out.push(a)
  return out
}

export default function Truth() {
  const t = useT()
  const [src, setSrc] = useState("A.B + A'.C")
  const p = useMemo(() => { try { return { a: parse(src) } } catch (e) { return { err: (e as Error).message } } }, [src])
  const [n, setN] = useState(3)
  const VS = ['A', 'B', 'C', 'D'].slice(0, n)
  const [out, setOut] = useState<number[]>([0, 1, 0, 1, 0, 0, 1, 1])
  const o = out.slice(0, 2 ** n).concat(Array(Math.max(0, 2 ** n - out.length)).fill(0))
  const toggle = (r: number) => setOut(o.map((x, k) => (k === r ? 1 - x : x)))

  const cols: Col[] = p.a ? subs(p.a).map((s, k, arr) => ({ label: show(s), f: e => evaluate(s, e), strong: k === arr.length - 1 })) : []
  const vs = p.a ? (vars(p.a).length ? vars(p.a) : ['A']) : []

  return (
    <>
      <T en={<>
        <p className="lede">A truth table lists the output for every combination of inputs. n inputs give 2ⁿ rows.</p>
        <h2>Equation → truth table</h2>
        <p>Work out the small parts first, one column each, then combine them.</p>
      </>} bn={<>
        <p className="lede">সত্যক সারণিতে ইনপুটের প্রতিটি সমন্বয়ের জন্য আউটপুট লেখা থাকে। n টি ইনপুটে 2ⁿ টি সারি।</p>
        <h2>সমীকরণ থেকে সত্যক সারণি</h2>
        <p>প্রথমে ছোট অংশগুলোর মান বের করো, প্রতিটির জন্য একটি কলাম, তারপর একসাথে মেলাও।</p>
      </>} />
      <div className="tool">
        <label className="f" htmlFor="tt-src">{t('Boolean expression', 'বুলিয়ান রাশি')}</label>
        <input id="tt-src" className="exin" type="text" value={src} onChange={e => setSrc(e.target.value)} />
        <p className="note">{t("NOT: A'  AND: A.B or AB  OR: A+B  XOR: A^B", "NOT: A'  AND: A.B বা AB  OR: A+B  XOR: A^B")}</p>
        {p.err ? <p className="err">{t('Cannot read that: ', 'বুঝতে পারছি না: ') + p.err}</p> : <TruthTable vs={vs} cols={cols} />}
      </div>

      <T en={<>
        <h2>Truth table → equation</h2>
        <div className="grid2">
          <div className="box"><h3>Sum of products (SOP)</h3><p>Take each row where the output is <b>1</b>. Write a product term: the variable if it is 1, its complement if it is 0. Add the terms.</p></div>
          <div className="box"><h3>Product of sums (POS)</h3><p>Take each row where the output is <b>0</b>. Write a sum term: the variable if it is 0, its complement if it is 1. Multiply the terms.</p></div>
        </div>
      </>} bn={<>
        <h2>সত্যক সারণি থেকে সমীকরণ</h2>
        <div className="grid2">
          <div className="box"><h3>গুণফলের যোগফল (SOP)</h3><p>যে সারিতে আউটপুট <b>1</b> সেগুলো নাও। ইনপুট 1 হলে চলক, 0 হলে তার পূরক লিখে গুণফল পদ তৈরি করো। পদগুলো যোগ করো।</p></div>
          <div className="box"><h3>যোগফলের গুণফল (POS)</h3><p>যে সারিতে আউটপুট <b>0</b> সেগুলো নাও। ইনপুট 0 হলে চলক, 1 হলে তার পূরক লিখে যোগফল পদ তৈরি করো। পদগুলো গুণ করো।</p></div>
        </div>
      </>} />
      <div className="tool">
        <div className="row"><b>{t('Inputs', 'ইনপুট')}:</b><div className="pills">{[2, 3, 4].map(k => <button key={k} aria-pressed={k === n} onClick={() => setN(k)}>{k}</button>)}</div></div>
        <p className="note">{t('Tap a row to flip its output.', 'কোনো সারিতে চাপ দিলে আউটপুট বদলাবে।')}</p>
        <div className="grid2">
          <TruthTable vs={VS} cols={[{ label: 'Y', f: e => o[rows(VS).findIndex(x => VS.every(v => x[v] === e[v]))], strong: true }]} onRow={toggle} />
          <div>
            <h3>SOP</h3><p className="math">Y = {sop(VS, o)}</p>
            <h3>POS</h3><p className="math">Y = {pos(VS, o)}</p>
            <h3>{t('Simplified', 'সরল রূপ')}</h3><p className="math"><span className="hl">Y = {minimize(VS, o)}</span></p>
          </div>
        </div>
      </div>
    </>
  )
}
