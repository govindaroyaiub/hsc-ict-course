import type { Database, SqlJsStatic } from 'sql.js'
import { SEED_SQL } from './data'

let engine: Promise<SqlJsStatic> | null = null

/** Loads SQLite (WASM) once, only when a chapter 6 lab first needs it */
export function sqlEngine() {
  if (!engine) engine = Promise.all([import('sql.js'), import('sql.js/dist/sql-wasm.wasm?url')])
    .then(([m, w]) => m.default({ locateFile: () => w.default }))
    .catch(e => { engine = null; throw e })
  return engine
}

/** A fresh copy of the sample board-result database */
export async function freshDb(seed = SEED_SQL): Promise<Database> {
  const S = await sqlEngine()
  const db = new S.Database()
  db.run('PRAGMA foreign_keys = ON;')
  db.exec(seed)
  return db
}

export type Res = { columns: string[]; values: (string | number | null | Uint8Array)[][] }

/** Run a query and return the rows of its last result (or null) */
export function rowsOf(db: Database, sql: string): Res | null {
  const r = db.exec(sql)
  return r.length ? r[r.length - 1] : null
}

/** Same rows in the same order (column names ignored) */
export const sameRows = (a: Res | null, b: Res | null) => !!a && !!b && JSON.stringify(a.values) === JSON.stringify(b.values)

/** Same rows in any order */
export const sameSet = (a: Res | null, b: Res | null) => {
  if (!a || !b) return false
  const k = (r: Res) => r.values.map(v => JSON.stringify(v)).sort().join('|')
  return k(a) === k(b)
}
