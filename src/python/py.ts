import type { In, Msg, Step } from './worker'

export type { Step }
/** out = screen text with input echoed; prog = only what the program printed; inp = the Input box lines used */
export type PyResult = { out: string; prog: string; inp?: string[]; error: string | null; steps: Step[] | null; timeout?: boolean }

type Pending = { id: number; resolve: (r: PyResult) => void; timer: number }

let worker: Worker | null = null
let ready: Promise<void> | null = null
let pending: Pending | null = null
let seq = 0

function start() {
  worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
  ready = new Promise((res, rej) => {
    worker!.onmessage = (e: MessageEvent<Msg>) => {
      const m = e.data
      if (m.type === 'ready') res()
      else if (m.type === 'fail') { rej(new Error(m.error)); kill() }
      else if (m.type === 'done' && pending && m.id === pending.id) {
        clearTimeout(pending.timer)
        const p = pending; pending = null
        p.resolve({ out: m.out, prog: m.prog, error: m.error, steps: m.steps })
      }
    }
    worker!.onerror = () => { rej(new Error('worker error')); kill() }
  })
  return ready
}

function kill() { worker?.terminate(); worker = null; ready = null }

/** Loads Python (about 12 MB the first time, cached after) */
export const pyReady = () => ready ?? start()

/** Run code; an endless loop is stopped after `limit` ms by restarting Python */
export async function runPy(code: string, opts: { stdin?: string[]; trace?: boolean; limit?: number } = {}): Promise<PyResult> {
  await pyReady()
  if (pending) stopPy()
  await pyReady()
  const id = ++seq
  return new Promise(resolve => {
    const timer = window.setTimeout(() => {
      if (pending?.id !== id) return
      pending = null; kill(); start().catch(() => {})
      resolve({ out: '', prog: '', error: null, steps: null, timeout: true })
    }, opts.limit ?? 5000)
    pending = { id, resolve, timer }
    worker!.postMessage({ id, code, stdin: opts.stdin ?? [], trace: !!opts.trace } satisfies In)
  })
}

/** Stop a running program (restarts Python) */
export function stopPy() {
  if (!pending) return
  clearTimeout(pending.timer)
  const p = pending; pending = null
  kill(); start().catch(() => {})
  p.resolve({ out: '', prog: '', error: null, steps: null, timeout: true })
}
