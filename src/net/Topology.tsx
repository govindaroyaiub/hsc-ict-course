import { useMemo, useState } from 'react'
import { T, useT } from '../lib/i18n'
import { bd, SortGame } from '../ict/kit'

type Kind = 'pc' | 'hub' | 'tap'
type Nd = { x: number; y: number; k: Kind }
type Topo = 'bus' | 'ring' | 'star' | 'tree' | 'mesh'

function build(tp: Topo, n: number): { nodes: Nd[]; edges: [number, number][] } {
  const nodes: Nd[] = [], edges: [number, number][] = []
  const circle = (cx: number, cy: number, r: number, m: number, off = -Math.PI / 2) => Array.from({ length: m }, (_, k) => ({ x: cx + Math.cos(off + k * 2 * Math.PI / m) * r, y: cy + Math.sin(off + k * 2 * Math.PI / m) * r }))
  if (tp === 'bus') {
    for (let k = 0; k < n; k++) { const x = 60 + k * (380 / (n - 1)); nodes.push({ x, y: 150, k: 'tap' }) }
    for (let k = 0; k < n; k++) nodes.push({ x: nodes[k].x, y: k % 2 ? 230 : 70, k: 'pc' })
    for (let k = 0; k < n - 1; k++) edges.push([k, k + 1])
    for (let k = 0; k < n; k++) edges.push([k, n + k])
  } else if (tp === 'ring') {
    circle(250, 150, 110, n).forEach(p => nodes.push({ ...p, k: 'pc' }))
    for (let k = 0; k < n; k++) edges.push([k, (k + 1) % n])
  } else if (tp === 'star') {
    nodes.push({ x: 250, y: 150, k: 'hub' })
    circle(250, 150, 115, n).forEach(p => nodes.push({ ...p, k: 'pc' }))
    for (let k = 1; k <= n; k++) edges.push([0, k])
  } else if (tp === 'tree') {
    nodes.push({ x: 250, y: 40, k: 'hub' }, { x: 140, y: 130, k: 'hub' }, { x: 360, y: 130, k: 'hub' })
    edges.push([0, 1], [0, 2])
    const left = Math.ceil(n / 2)
    for (let k = 0; k < n; k++) { const side = k < left ? 1 : 2, j = k < left ? k : k - left, m = k < left ? left : n - left; nodes.push({ x: (side === 1 ? 140 : 360) + (j - (m - 1) / 2) * 52, y: 240, k: 'pc' }); edges.push([side, nodes.length - 1]) }
  } else {
    circle(250, 150, 115, n).forEach(p => nodes.push({ ...p, k: 'pc' }))
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) edges.push([a, b])
  }
  return { nodes, edges }
}

const INFO: Record<Topo, { en: string; bn: string; pEn: string; pBn: string; cEn: string; cBn: string }> = {
  bus: { en: 'Bus', bn: 'বাস', pEn: 'Cheap, little cable, easy to add a computer.', pBn: 'সস্তা, কম তার লাগে, নতুন কম্পিউটার যোগ করা সহজ।', cEn: 'One break in the main cable (backbone) splits the network. Slow with heavy traffic.', cBn: 'মূল তারে (ব্যাকবোন) একটি ভাঙনেই নেটওয়ার্ক বিচ্ছিন্ন। বেশি ট্রাফিকে ধীর।' },
  ring: { en: 'Ring', bn: 'রিং', pEn: 'Each computer passes data to the next; no collisions, equal access.', pBn: 'প্রতিটি কম্পিউটার পরেরটিকে ডেটা দেয়; সংঘর্ষ নেই, সবার সমান সুযোগ।', cEn: 'In a one-way ring, one broken link or computer can stop everything. Hard to add computers.', cBn: 'একমুখী রিংয়ে একটি সংযোগ বা কম্পিউটার নষ্ট হলে পুরো নেটওয়ার্ক থেমে যেতে পারে। কম্পিউটার যোগ করা কঠিন।' },
  star: { en: 'Star', bn: 'স্টার', pEn: 'One broken cable affects only one computer. Easy to manage. Most common in LANs.', pBn: 'একটি তার নষ্ট হলে শুধু একটি কম্পিউটার বিচ্ছিন্ন হয়। ব্যবস্থাপনা সহজ। LAN এ সবচেয়ে প্রচলিত।', cEn: 'If the central hub/switch fails, the whole network stops. Needs more cable.', cBn: 'কেন্দ্রীয় হাব/সুইচ নষ্ট হলে পুরো নেটওয়ার্ক বন্ধ। বেশি তার লাগে।' },
  tree: { en: 'Tree', bn: 'ট্রি', pEn: 'Stars joined in levels (hierarchy). Easy to expand; good for big organisations.', pBn: 'স্টারগুলো স্তরে স্তরে যুক্ত (হায়ারার্কি)। সম্প্রসারণ সহজ; বড় প্রতিষ্ঠানের জন্য ভালো।', cEn: 'If the root fails, branches cannot talk to each other. Lots of cable.', cBn: 'মূল (রুট) নষ্ট হলে শাখাগুলো পরস্পরের সাথে যোগাযোগ করতে পারে না। অনেক তার লাগে।' },
  mesh: { en: 'Mesh', bn: 'মেশ', pEn: 'Every computer links to every other: many routes, very reliable, fast.', pBn: 'প্রতিটি কম্পিউটার বাকি সবগুলোর সাথে যুক্ত: অনেক পথ, অত্যন্ত নির্ভরযোগ্য ও দ্রুত।', cEn: 'Needs n(n−1)/2 cables: very expensive and complex.', cBn: 'n(n−1)/2 টি তার লাগে: অত্যন্ত ব্যয়বহুল ও জটিল।' }
}

function Builder() {
  const t = useT()
  const [tp, setTp] = useState<Topo>('star')
  const [n, setN] = useState(6)
  const [cut, setCut] = useState<Set<number>>(new Set())
  const [dead, setDead] = useState<Set<number>>(new Set())
  const [sel, setSel] = useState<number | null>(null)
  const { nodes, edges } = useMemo(() => build(tp, n), [tp, n])
  const reset = () => { setCut(new Set()); setDead(new Set()); setSel(null) }
  const comp = useMemo(() => {
    const p = nodes.map((_, k) => k)
    const f = (x: number): number => (p[x] === x ? x : (p[x] = f(p[x])))
    edges.forEach(([a, b], k) => { if (!cut.has(k) && !dead.has(a) && !dead.has(b)) p[f(a)] = f(b) })
    return nodes.map((_, k) => f(k))
  }, [nodes, edges, cut, dead])
  const pcs = nodes.map((x, k) => ({ x, k })).filter(o => o.x.k === 'pc' && !dead.has(o.k)).map(o => o.k)
  let pairs = 0, ok = 0
  for (let a = 0; a < pcs.length; a++) for (let b = a + 1; b < pcs.length; b++) { pairs++; if (comp[pcs[a]] === comp[pcs[b]]) ok++ }
  const totalPc = nodes.filter(x => x.k === 'pc').length
  const allPairs = totalPc * (totalPc - 1) / 2
  const pct = allPairs ? Math.round(ok / allPairs * 100) : 0
  const toggle = (s: Set<number>, k: number) => { const c = new Set(s); if (c.has(k)) c.delete(k); else c.add(k); return c }
  const inf = INFO[tp]
  return (
    <div className="tool">
      <div className="tool-h">{t('Topology lab: break things and see what happens', 'টপোলজি ল্যাব: কিছু ভেঙে দেখো কী হয়')}</div>
      <div className="row">
        <div className="pills">{(Object.keys(INFO) as Topo[]).map(k => <button key={k} aria-pressed={tp === k} onClick={() => { setTp(k); reset() }}>{t(INFO[k].en, INFO[k].bn)}</button>)}</div>
        <label className="fld"><span>{t('Computers', 'কম্পিউটার')}: {t(String(n), bd(n))}</span><input type="range" min={4} max={8} value={n} onChange={e => { setN(+e.target.value); reset() }} style={{ width: 120, accentColor: 'var(--g)' }} /></label>
      </div>
      <div className="topo">
        <svg viewBox="0 0 500 300" className="topo-svg">
          {edges.map(([a, b], k) => {
            const A = nodes[a], B = nodes[b], br = cut.has(k), lit = sel !== null && !br && comp[a] === comp[sel] && !dead.has(a) && !dead.has(b)
            const back = tp === 'bus' && nodes[a].k === 'tap' && nodes[b].k === 'tap'
            return <g key={k} className="te" onClick={() => setCut(toggle(cut, k))}>
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} className="te-hit" />
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} className={'te-l' + (br ? ' br' : '') + (lit ? ' lit' : '') + (back ? ' back' : '')} />
              {br && <text x={(A.x + B.x) / 2} y={(A.y + B.y) / 2 + 5} textAnchor="middle" className="te-x">✂</text>}
            </g>
          })}
          {tp === 'bus' && <><rect x="40" y="144" width="10" height="12" className="term" /><rect x="450" y="144" width="10" height="12" className="term" /></>}
          {nodes.map((x, k) => x.k === 'tap' ? <circle key={k} cx={x.x} cy={x.y} r="4" className="tap" /> : (
            <g key={k} transform={`translate(${x.x} ${x.y})`} className={'tn ' + x.k + (dead.has(k) ? ' dead' : '') + (sel !== null && comp[k] === comp[sel] && !dead.has(k) ? ' lit' : '') + (sel === k ? ' sel' : '')}
              onClick={() => { if (x.k === 'hub') setDead(toggle(dead, k)); else if (dead.has(k)) setDead(toggle(dead, k)); else setSel(sel === k ? null : k) }}
              onDoubleClick={() => x.k === 'pc' && setDead(toggle(dead, k))}>
              {x.k === 'hub' ? <rect x="-26" y="-15" width="52" height="30" rx="7" /> : <rect x="-20" y="-15" width="40" height="30" rx="6" />}
              <text y="5" textAnchor="middle">{dead.has(k) ? '💥' : x.k === 'hub' ? (tp === 'star' || tp === 'tree' ? t('hub', 'হাব') : '') : String.fromCharCode(65 + nodes.slice(0, k).filter(o => o.k === 'pc').length)}</text>
            </g>
          ))}
        </svg>
        <div className="topo-side">
          <div className="topo-meter"><b>{t(String(pct), bd(pct))}%</b><span>{t('of computer pairs can still talk', 'কম্পিউটার জোড়া এখনো যোগাযোগ করতে পারছে')}</span><div className="ch-bar"><i style={{ width: `${pct}%`, background: pct === 100 ? 'var(--g)' : pct > 40 ? '#e0a300' : 'var(--r)' }} /></div></div>
          <p className="math">🔗 {t('Links', 'সংযোগ')}: {t(String(edges.length), bd(edges.length))}{tp === 'mesh' && <> = {t(`${n}×${n - 1}/2`, `${bd(n)}×${bd(n - 1)}/২`)}</>}</p>
          <p><b>👍</b> {t(inf.pEn, inf.pBn)}</p>
          <p><b>👎</b> {t(inf.cEn, inf.cBn)}</p>
          <button className="btn ghost small" onClick={reset}>{t('Repair everything', 'সব ঠিক করো')}</button>
        </div>
      </div>
      <p className="note">{t('Click a cable to cut it (click again to repair). Click the hub to make it fail. Click a computer to light up everyone it can reach; double-click it to switch it off.', 'তারে ক্লিক করে কাটো (আবার ক্লিক করলে জোড়া লাগবে)। হাবে ক্লিক করে বিকল করো। কম্পিউটারে ক্লিক করলে সে যাদের সাথে যোগাযোগ করতে পারে তারা আলোকিত হবে; ডাবল-ক্লিক করলে বন্ধ হবে।')}</p>
    </div>
  )
}

export default function Topology() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede"><b>Network topology</b> is the layout of how computers, cables and devices are connected. The main topologies are <b>bus, ring, star, tree and mesh</b>. A mix of two or more is a <b>hybrid</b> topology (the internet is one).</p>}
         bn={<p className="lede">নেটওয়ার্কে কম্পিউটার, তার ও যন্ত্রগুলো কীভাবে সংযুক্ত থাকে তার নকশাকে <b>নেটওয়ার্ক টপোলজি</b> বলে। প্রধান টপোলজি: <b>বাস, রিং, স্টার, ট্রি ও মেশ</b>। দুই বা ততোধিক মিলে তৈরি হয় <b>হাইব্রিড</b> টপোলজি (ইন্টারনেট এর উদাহরণ)।</p>} />
      <Builder />
      <h2>{t('Which topology?', 'কোন টপোলজি?')}</h2>
      <SortGame bins={[['Bus', 'বাস'], ['Star', 'স্টার'], ['Mesh', 'মেশ']]} items={[
        { t: ['Every computer has a direct cable to every other', 'প্রতিটি কম্পিউটারের অন্য সবগুলোর সাথে সরাসরি তার'], bin: 2, why: ['Full connection.', 'পূর্ণ সংযোগ।'] },
        { t: ['All computers share one main cable with terminators at both ends', 'সব কম্পিউটার একটি মূল তার ব্যবহার করে, দুই প্রান্তে টার্মিনেটর'], bin: 0, why: ['The backbone.', 'ব্যাকবোন।'] },
        { t: ['A switch in the middle of a college lab', 'কলেজ ল্যাবের মাঝখানে একটি সুইচ'], bin: 1, why: ['Central device.', 'কেন্দ্রীয় যন্ত্র।'] },
        { t: ['10 computers need 45 cables', '১০টি কম্পিউটারে ৪৫টি তার লাগে'], bin: 2, why: ['10×9/2 = 45.', '১০×৯/২ = ৪৫।'] },
        { t: ['Cheapest: uses the least cable', 'সবচেয়ে সস্তা: সবচেয়ে কম তার'], bin: 0, why: ['One shared line.', 'একটি সাধারণ লাইন।'] },
        { t: ['Central device fails → whole network down', 'কেন্দ্রীয় যন্ত্র নষ্ট → পুরো নেটওয়ার্ক বন্ধ'], bin: 1, why: ['Single point of failure.', 'একক ব্যর্থতার বিন্দু।'] }
      ]} />
    </>
  )
}
