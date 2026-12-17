import { GateShape, outX, pinX, type GateType } from './Gate'

export type NetGate = { id: string; type: GateType; x: number; y: number; h?: number; in: string[]; label?: string }
export type NetDef = {
  w: number; h: number
  inputs: { id: string; y: number; label?: string }[]
  gates: NetGate[]
  outputs: { src: string; label: string; y?: number }[]
}

export function gateFn(t: GateType, xs: number[]) {
  const and = xs.every(Boolean), or = xs.some(Boolean), x = xs.reduce((a, b) => a ^ b, 0)
  const r = { AND: and, OR: or, NOT: !xs[0], BUF: !!xs[0], NAND: !and, NOR: !or, XOR: !!x, XNOR: !x }[t]
  return r ? 1 : 0
}

/** Evaluate a net in gate order (gates must be listed after their sources). */
export function run(def: NetDef, env: Record<string, number>) {
  const v: Record<string, number> = { ...env }
  for (const g of def.gates) v[g.id] = gateFn(g.type, g.in.map(s => v[s] ?? 0))
  return v
}

export function Net({ def, env, onToggle }: { def: NetDef; env: Record<string, number>; onToggle?: (id: string) => void }) {
  const v = run(def, env)
  const pos: Record<string, { x: number; y: number }> = {}
  def.inputs.forEach(i => { pos[i.id] = { x: 44, y: i.y } })
  def.gates.forEach(g => { pos[g.id] = { x: g.x + outX(g.type), y: g.y + (g.h ?? 40) / 2 } })
  const lampX = def.w - 64
  return (
    <div className="scroll">
      <svg className="circuit" width={def.w} height={def.h} viewBox={`0 0 ${def.w} ${def.h}`}>
        {def.gates.map(g => {
          const h = g.h ?? 40
          return g.in.map((s, i) => {
            const py = g.in.length === 1 ? h / 2 : ((i + 0.5) * h) / g.in.length
            const o = pos[s], ex = g.x + pinX(g.type, py, h), ey = g.y + py
            const mx = g.x - 14 - i * 7
            return <path key={g.id + i} className={'wire' + (v[s] ? ' on' : '')} d={`M${o.x},${o.y} H${Math.max(mx, o.x + 6)} V${ey} H${ex}`} />
          })
        })}
        {def.outputs.map(o => {
          const p = pos[o.src], y = o.y ?? p.y
          return <path key={'w' + o.label} className={'wire' + (v[o.src] ? ' on' : '')} d={`M${p.x},${p.y} H${lampX - 40} V${y} H${lampX - 13}`} />
        })}
        {def.gates.map(g => (
          <g key={g.id}>
            <GateShape type={g.type} x={g.x} y={g.y} h={g.h ?? 40} on={!!v[g.id]} />
            {g.label && <text x={g.x + 20} y={g.y - 6} className="glabel" textAnchor="middle">{g.label}</text>}
          </g>
        ))}
        {def.inputs.map(i => (
          <g key={i.id} className={'inp' + (v[i.id] ? ' on' : '')} onClick={() => onToggle?.(i.id)} style={{ cursor: onToggle ? 'pointer' : undefined }}>
            <rect x={4} y={i.y - 14} width={40} height={28} rx={7} />
            <text x={24} y={i.y + 5} textAnchor="middle">{(i.label ?? i.id)}={v[i.id] ? 1 : 0}</text>
          </g>
        ))}
        {def.outputs.map(o => {
          const p = pos[o.src], y = o.y ?? p.y
          return (
            <g key={o.label}>
              <circle className={'lamp' + (v[o.src] ? ' on' : '')} cx={lampX} cy={y} r={13} />
              <text x={lampX} y={y + 5} textAnchor="middle" className="lampt">{v[o.src]}</text>
              <text x={lampX + 18} y={y + 5} className="olabel">{o.label}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
