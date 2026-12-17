import { useState } from 'react'
import { T, useT } from '../lib/i18n'
import { Net, run, type NetDef } from '../components/Net'

const HALF: NetDef = {
  w: 460, h: 150, inputs: [{ id: 'A', y: 40 }, { id: 'B', y: 100 }],
  gates: [{ id: 's', type: 'XOR', x: 170, y: 15, in: ['A', 'B'] }, { id: 'c', type: 'AND', x: 170, y: 90, in: ['A', 'B'] }],
  outputs: [{ src: 's', label: 'S' }, { src: 'c', label: 'C' }]
}
const FULL: NetDef = {
  w: 560, h: 230, inputs: [{ id: 'A', y: 35 }, { id: 'B', y: 75 }, { id: 'Ci', y: 175, label: 'C' }],
  gates: [
    { id: 'x1', type: 'XOR', x: 120, y: 35, in: ['A', 'B'], label: 'HA1' },
    { id: 'a1', type: 'AND', x: 120, y: 105, in: ['A', 'B'] },
    { id: 's', type: 'XOR', x: 260, y: 55, in: ['x1', 'Ci'], label: 'HA2' },
    { id: 'a2', type: 'AND', x: 260, y: 130, in: ['x1', 'Ci'] },
    { id: 'c', type: 'OR', x: 380, y: 140, in: ['a2', 'a1'] }
  ],
  outputs: [{ src: 's', label: 'S' }, { src: 'c', label: 'Cout' }]
}
const DEC: NetDef = {
  w: 480, h: 270, inputs: [{ id: 'A', y: 40 }, { id: 'B', y: 90 }],
  gates: [
    { id: 'nA', type: 'NOT', x: 90, y: 150, in: ['A'] }, { id: 'nB', type: 'NOT', x: 90, y: 210, in: ['B'] },
    { id: 'D0', type: 'AND', x: 260, y: 10, in: ['nA', 'nB'] }, { id: 'D1', type: 'AND', x: 260, y: 75, in: ['nA', 'B'] },
    { id: 'D2', type: 'AND', x: 260, y: 140, in: ['A', 'nB'] }, { id: 'D3', type: 'AND', x: 260, y: 205, in: ['A', 'B'] }
  ],
  outputs: [{ src: 'D0', label: 'D0' }, { src: 'D1', label: 'D1' }, { src: 'D2', label: 'D2' }, { src: 'D3', label: 'D3' }]
}
const ENC: NetDef = {
  w: 460, h: 190, inputs: [{ id: 'D0', y: 30 }, { id: 'D1', y: 70 }, { id: 'D2', y: 115 }, { id: 'D3', y: 160 }],
  gates: [{ id: 'A1', type: 'OR', x: 230, y: 115, in: ['D2', 'D3'] }, { id: 'A0', type: 'OR', x: 230, y: 30, in: ['D1', 'D3'] }],
  outputs: [{ src: 'A1', label: 'A1' }, { src: 'A0', label: 'A0' }]
}

function Live({ def, init, radio }: { def: NetDef; init: Record<string, number>; radio?: boolean }) {
  const [env, setEnv] = useState(init)
  const tog = (id: string) => setEnv(radio ? Object.fromEntries(def.inputs.map(i => [i.id, i.id === id ? 1 : 0])) : { ...env, [id]: env[id] ? 0 : 1 })
  const v = run(def, env)
  return (
    <div className="tool">
      <Net def={def} env={env} onToggle={tog} />
      <p className="math">{def.outputs.map(o => `${o.label} = ${v[o.src]}`).join('   ·   ')}</p>
    </div>
  )
}

export default function Circuits() {
  const t = useT()
  return (
    <>
      <T en={<p className="lede">Combinational circuits are built from gates; their output depends only on the current inputs. The three in the syllabus: adders, decoders and encoders. Tap the inputs on each circuit.</p>}
         bn={<p className="lede">গেট দিয়ে তৈরি যে সার্কিটের আউটপুট শুধু বর্তমান ইনপুটের উপর নির্ভর করে তাকে কম্বিনেশনাল সার্কিট বলে। সিলেবাসে আছে: অ্যাডার, ডিকোডার ও এনকোডার। প্রতিটি সার্কিটের ইনপুটে চাপ দিয়ে দেখো।</p>} />

      <T en={<><h2>Half adder</h2><p>Adds two bits. Sum S = A ⊕ B, carry C = A.B. It cannot take a carry from a previous column.</p></>}
         bn={<><h2>হাফ অ্যাডার</h2><p>দুটি বিট যোগ করে। যোগফল S = A ⊕ B, ক্যারি C = A.B। আগের কলামের ক্যারি নিতে পারে না।</p></>} />
      <Live def={HALF} init={{ A: 1, B: 1 }} />

      <T en={<><h2>Full adder</h2><p>Adds three bits: A, B and the carry in. Built from two half adders and an OR gate.<br />S = A ⊕ B ⊕ C, Cout = AB + C(A ⊕ B)</p></>}
         bn={<><h2>ফুল অ্যাডার</h2><p>তিনটি বিট যোগ করে: A, B ও আগের ক্যারি। দুটি হাফ অ্যাডার ও একটি OR গেট দিয়ে তৈরি।<br />S = A ⊕ B ⊕ C, Cout = AB + C(A ⊕ B)</p></>} />
      <Live def={FULL} init={{ A: 1, B: 0, Ci: 1 }} />
      <div className="scroll">
        <table className="t tt">
          <thead><tr><th>A</th><th>B</th><th>C</th><th className="strong">S</th><th className="strong">Cout</th></tr></thead>
          <tbody>{Array.from({ length: 8 }, (_, r) => { const a = r >> 2 & 1, b = r >> 1 & 1, c = r & 1, s = a + b + c; return <tr key={r}><td className="m">{a}</td><td className="m">{b}</td><td className="m">{c}</td><td className="r">{s & 1}</td><td className="r">{s >> 1}</td></tr> })}</tbody>
        </table>
      </div>
      <p className="note">{t('Chain n full adders, each carry out feeding the next carry in, to add two n-bit numbers (parallel adder).', 'n টি ফুল অ্যাডার পরপর যুক্ত করে (প্রতিটির ক্যারি পরেরটির ইনপুটে) দুটি n বিটের সংখ্যা যোগ করা যায় (প্যারালাল অ্যাডার)।')}</p>

      <T en={<><h2>Decoder (2-to-4)</h2><p>Turns an n-bit code into one of 2ⁿ output lines: exactly one output is 1. Used to select a memory chip or a display segment.</p></>}
         bn={<><h2>ডিকোডার (২ থেকে ৪)</h2><p>n বিটের কোডকে 2ⁿ টি আউটপুট লাইনের একটিতে পরিণত করে: ঠিক একটি আউটপুট 1 হয়। মেমোরি চিপ বা ডিসপ্লে সেগমেন্ট বাছাইয়ে ব্যবহৃত।</p></>} />
      <Live def={DEC} init={{ A: 1, B: 0 }} />

      <T en={<><h2>Encoder (4-to-2)</h2><p>The reverse: one of 2ⁿ inputs is active, and the output is its n-bit code. A keyboard uses an encoder to turn a key press into a code. Only one input may be 1 at a time.<br />A1 = D2 + D3, A0 = D1 + D3</p></>}
         bn={<><h2>এনকোডার (৪ থেকে ২)</h2><p>ডিকোডারের বিপরীত: 2ⁿ টি ইনপুটের একটি সক্রিয় থাকে, আউটপুট হয় তার n বিটের কোড। কিবোর্ড এনকোডার দিয়ে কী চাপাকে কোডে বদলায়। একবারে একটি ইনপুটই 1 হতে পারে।<br />A1 = D2 + D3, A0 = D1 + D3</p></>} />
      <Live def={ENC} init={{ D0: 0, D1: 0, D2: 1, D3: 0 }} radio />
    </>
  )
}
