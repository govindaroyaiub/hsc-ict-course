import type { Ast, Env } from '../lib/logic'
import { evaluate, show } from '../lib/logic'

export type GateType = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR' | 'BUF'

/** Gate body path in a 50×h box, inputs at x≈0, output at x=50 (60 with bubble). */
function body(type: GateType, h: number) {
  const m = h / 2
  if (type === 'NOT' || type === 'BUF') return `M0,${m - 18} L40,${m} L0,${m + 18} Z`
  if (type === 'AND' || type === 'NAND') return `M0,0 H${50 - m} A${m},${m} 0 0 1 ${50 - m},${h} H0 Z`
  return `M0,0 Q14,${m} 0,${h} Q32,${h} 50,${m} Q32,0 0,0 Z`
}
const bubble = (t: GateType) => t === 'NOT' || t === 'NAND' || t === 'NOR' || t === 'XNOR'
export const outX = (t: GateType) => (t === 'NOT' || t === 'BUF' ? 40 : 50) + (bubble(t) ? 10 : 0)
const inX = (t: GateType, y: number, h: number) => {
  if (t === 'OR' || t === 'NOR' || t === 'XOR' || t === 'XNOR') { const u = y / h; return 2 * u * (1 - u) * 14 + (t.startsWith('X') ? 0 : 0) }
  return 0
}

export function GateShape({ type, x, y, h = 40, on }: { type: GateType; x: number; y: number; h?: number; on?: boolean }) {
  const ox = type === 'NOT' || type === 'BUF' ? 40 : 50
  return (
    <g transform={`translate(${x},${y})`} className={'gate' + (on ? ' on' : '')}>
      {(type === 'XOR' || type === 'XNOR') && <path d={`M-7,0 Q7,${h / 2} -7,${h}`} className="gx" />}
      <path d={body(type, h)} />
      {bubble(type) && <circle cx={ox + 5} cy={h / 2} r={5} />}
    </g>
  )
}

/** Pin x offset where an input wire should end on gate at height h */
export const pinX = (t: GateType, py: number, h: number) => inX(t, py, h)

// ---------- circuit from expression ----------
type Node = { ast: Ast; type?: GateType; kids: Node[]; col: number; y: number; h: number; label?: string }

function build(a: Ast): Node {
  if (a.k === 'var' || a.k === 'const') return { ast: a, kids: [], col: 0, y: 0, h: 0, label: a.k === 'var' ? a.n : String(a.v) }
  if (a.k === 'not') return { ast: a, type: 'NOT', kids: [build(a.a)], col: 0, y: 0, h: 40 }
  const type: GateType = a.k === 'and' ? 'AND' : a.k === 'or' ? 'OR' : 'XOR'
  return { ast: a, type, kids: a.xs.map(build), col: 0, y: 0, h: Math.max(40, a.xs.length * 22) }
}

const ROW = 44, COLW = 110, LEFT = 40

export function Circuit({ ast, env, onToggle }: { ast: Ast; env: Env; onToggle?: (v: string) => void }) {
  const root = build(ast)
  let row = 0
  function place(n: Node): void {
    if (!n.kids.length) { n.col = 0; n.y = row++ * ROW + ROW / 2; return }
    n.kids.forEach(place)
    n.col = 1 + Math.max(...n.kids.map(k => k.col))
    n.y = n.kids.reduce((s, k) => s + k.y, 0) / n.kids.length
  }
  place(root)
  const cols = root.col
  const W = LEFT + cols * COLW + 70, H = Math.max(row * ROW, root.h + 10)
  const gx = (n: Node) => LEFT + n.col * COLW - 60
  const outOf = (n: Node) => (n.type ? { x: gx(n) + outX(n.type), y: n.y } : { x: LEFT, y: n.y })
  const els: React.ReactNode[] = []
  let key = 0
  function draw(n: Node) {
    const v = evaluate(n.ast, env)
    if (!n.type) {
      els.push(
        <g key={key++} className={'inp' + (v ? ' on' : '')} onClick={() => n.ast.k === 'var' && onToggle?.(n.ast.n)} style={{ cursor: onToggle ? 'pointer' : undefined }}>
          <rect x={2} y={n.y - 13} width={30} height={26} rx={6} />
          <text x={17} y={n.y + 5} textAnchor="middle">{n.label}</text>
        </g>
      )
      return
    }
    const top = n.y - n.h / 2
    n.kids.forEach((k, i) => {
      draw(k)
      const o = outOf(k)
      const py = n.kids.length === 1 ? n.h / 2 : ((i + 0.5) * n.h) / n.kids.length
      const ex = gx(n) + pinX(n.type!, py, n.h), ey = top + py
      const mx = (o.x + gx(n)) / 2 + (i - (n.kids.length - 1) / 2) * 4
      els.push(<path key={key++} className={'wire' + (evaluate(k.ast, env) ? ' on' : '')} d={`M${o.x},${o.y} H${mx} V${ey} H${ex}`} />)
    })
    els.push(<GateShape key={key++} type={n.type} x={gx(n)} y={top} h={n.h} on={!!v} />)
  }
  draw(root)
  const o = outOf(root), out = evaluate(ast, env)
  return (
    <div className="scroll">
      <svg className="circuit" width={W + 60} height={H + 10} viewBox={`0 -5 ${W + 60} ${H + 10}`} role="img" aria-label={`Circuit for ${show(ast)}`}>
        {els}
        <path className={'wire' + (out ? ' on' : '')} d={`M${o.x},${o.y} H${o.x + 30}`} />
        <circle className={'lamp' + (out ? ' on' : '')} cx={o.x + 44} cy={o.y} r={13} />
        <text x={o.x + 44} y={o.y + 5} textAnchor="middle" className="lampt">{out}</text>
      </svg>
    </div>
  )
}
