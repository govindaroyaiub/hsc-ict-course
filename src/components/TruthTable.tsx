import { rows, type Env } from '../lib/logic'

export type Col = { label: string; f: (e: Env) => number; strong?: boolean }

export function TruthTable({ vs, cols, active, onRow }: { vs: string[]; cols: Col[]; active?: number; onRow?: (r: number) => void }) {
  const rs = rows(vs)
  return (
    <div className="scroll">
      <table className="t tt">
        <thead><tr>{vs.map(v => <th key={v}>{v}</th>)}{cols.map((c, k) => <th key={k} className={c.strong ? 'strong' : ''}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rs.map((e, r) => (
            <tr key={r} className={r === active ? 'on' : ''} onClick={() => onRow?.(r)} style={{ cursor: onRow ? 'pointer' : undefined }}>
              {vs.map(v => <td key={v} className="m">{e[v]}</td>)}
              {cols.map((c, k) => <td key={k} className={c.strong ? 'r' : 'm'}>{c.f(e)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
