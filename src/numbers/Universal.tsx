import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { Net, type NetDef } from '../components/Net'

const W = 460
const NETS: { title: [string, string]; eq: string; def: NetDef }[] = [
  { title: ['NOT from NAND', 'NAND দিয়ে NOT'], eq: "(A.A)' = A'", def: { w: W, h: 90, inputs: [{ id: 'A', y: 45 }], gates: [{ id: 'g', type: 'NAND', x: 160, y: 25, in: ['A', 'A'] }], outputs: [{ src: 'g', label: "A'" }] } },
  { title: ['AND from NAND', 'NAND দিয়ে AND'], eq: "((A.B)')' = A.B", def: { w: W, h: 110, inputs: [{ id: 'A', y: 35 }, { id: 'B', y: 75 }], gates: [{ id: 'g1', type: 'NAND', x: 110, y: 35, in: ['A', 'B'] }, { id: 'g2', type: 'NAND', x: 230, y: 35, in: ['g1', 'g1'] }], outputs: [{ src: 'g2', label: 'A.B' }] } },
  { title: ['OR from NAND', 'NAND দিয়ে OR'], eq: "(A'.B')' = A + B", def: { w: W, h: 150, inputs: [{ id: 'A', y: 35 }, { id: 'B', y: 115 }], gates: [{ id: 'na', type: 'NAND', x: 100, y: 15, in: ['A', 'A'] }, { id: 'nb', type: 'NAND', x: 100, y: 95, in: ['B', 'B'] }, { id: 'g', type: 'NAND', x: 240, y: 55, in: ['na', 'nb'] }], outputs: [{ src: 'g', label: 'A+B' }] } },
  { title: ['NOT from NOR', 'NOR দিয়ে NOT'], eq: "(A+A)' = A'", def: { w: W, h: 90, inputs: [{ id: 'A', y: 45 }], gates: [{ id: 'g', type: 'NOR', x: 160, y: 25, in: ['A', 'A'] }], outputs: [{ src: 'g', label: "A'" }] } },
  { title: ['OR from NOR', 'NOR দিয়ে OR'], eq: "((A+B)')' = A + B", def: { w: W, h: 110, inputs: [{ id: 'A', y: 35 }, { id: 'B', y: 75 }], gates: [{ id: 'g1', type: 'NOR', x: 110, y: 35, in: ['A', 'B'] }, { id: 'g2', type: 'NOR', x: 230, y: 35, in: ['g1', 'g1'] }], outputs: [{ src: 'g2', label: 'A+B' }] } },
  { title: ['AND from NOR', 'NOR দিয়ে AND'], eq: "(A'+B')' = A.B", def: { w: W, h: 150, inputs: [{ id: 'A', y: 35 }, { id: 'B', y: 115 }], gates: [{ id: 'na', type: 'NOR', x: 100, y: 15, in: ['A', 'A'] }, { id: 'nb', type: 'NOR', x: 100, y: 95, in: ['B', 'B'] }, { id: 'g', type: 'NOR', x: 240, y: 55, in: ['na', 'nb'] }], outputs: [{ src: 'g', label: 'A.B' }] } }
]

function Card({ n }: { n: (typeof NETS)[number] }) {
  const t = useT()
  const [env, setEnv] = useState<Record<string, number>>({ A: 1, B: 0 })
  return (
    <div className="gcard">
      <div className="ghead"><h3>{t(n.title[0], n.title[1])}</h3><span className="m">{n.eq}</span></div>
      <Net def={n.def} env={env} onToggle={id => setEnv({ ...env, [id]: env[id] ? 0 : 1 })} />
    </div>
  )
}

export default function Universal() {
  return (
    <>
      <T en={<>
        <p className="lede">NAND and NOR are called <b>universal gates</b>: any circuit, and so every other gate, can be built using only NAND gates, or only NOR gates. Factories like this because one gate type is cheaper to make in bulk.</p>
        <p className="note">Tap the inputs on the left of each circuit.</p>
      </>} bn={<>
        <p className="lede">NAND ও NOR কে <b>সার্বজনীন গেট</b> বলা হয়: শুধু NAND গেট, অথবা শুধু NOR গেট দিয়েই যেকোনো সার্কিট এবং অন্য সব গেট তৈরি করা যায়। একই ধরনের গেট বেশি পরিমাণে তৈরি করা সস্তা, তাই এটি গুরুত্বপূর্ণ।</p>
        <p className="note">প্রতিটি সার্কিটের বামের ইনপুটে চাপ দাও।</p>
      </>} />
      <div className="gcards wide">{NETS.map((n, k) => <Card key={k} n={n} />)}</div>
      <T en={<>
        <h2>Implementing an equation with NOR only</h2>
        <p>Turn the equation into a form where every operation is a NOR, using double complement and De Morgan:</p>
        <div className="ex">Y = A + B.C<br />= A + ((B.C)')' <span className="arrow">double complement</span><br />= A + (B' + C')' <span className="arrow">De Morgan: B.C = (B'+C')'</span><br />= ((A + (B'+C')')')' <span className="arrow">OR = NOR then NOT</span><br />B' and C' come from NOR gates with tied inputs.</div>
      </>} bn={<>
        <h2>শুধু NOR দিয়ে সমীকরণ বাস্তবায়ন</h2>
        <p>দ্বৈত পূরক ও ডি-মরগানের সূত্র ব্যবহার করে সমীকরণকে এমন রূপে আনো যেন প্রতিটি অপারেশন NOR হয়:</p>
        <div className="ex">Y = A + B.C<br />= A + ((B.C)')' <span className="arrow">দ্বৈত পূরক</span><br />= A + (B' + C')' <span className="arrow">ডি-মরগান: B.C = (B'+C')'</span><br />= ((A + (B'+C')')')' <span className="arrow">OR = NOR এর পরে NOT</span><br />B' ও C' আসে দুই ইনপুট জোড়া লাগানো NOR গেট থেকে।</div>
      </>} />
    </>
  )
}
