/// <reference lib="webworker" />
import { loadPyodide, type PyodideInterface } from 'pyodide'

/** Runs student Python in a worker so an endless loop cannot freeze the page (the page kills the worker). */

export type Step = { line: number; vars: [string, string][]; out: string }
export type In = { id: number; code: string; stdin: string[]; trace: boolean }
export type Msg =
  | { type: 'ready' }
  | { type: 'fail'; error: string }
  | { type: 'done'; id: number; out: string; prog: string; error: string | null; steps: Step[] | null }

const RUNNER = `
import sys, traceback, types
def __hsc_run(code, trace):
    ns = {'__name__': '__main__'}
    steps, pending = [], None
    def snap(f):
        out = []
        for k, v in f.f_locals.items():
            if k.startswith('__') or isinstance(v, (types.ModuleType, types.FunctionType, type)):
                continue
            r = repr(v)
            out.append((k, r if len(r) <= 40 else r[:37] + '...'))
        return out
    def tr(frame, event, arg):
        nonlocal pending
        if frame.f_code.co_filename != '<main>':
            return None
        if event in ('line', 'return'):
            if pending is not None:
                steps.append([pending, snap(frame), __hsc_take()])
                if len(steps) > 400:
                    raise RuntimeError('trace stopped after 400 steps')
            pending = frame.f_lineno if event == 'line' else None
        return tr
    err = None
    try:
        c = compile(code, '<main>', 'exec')
        if trace:
            sys.settrace(tr)
        try:
            exec(c, ns)
        finally:
            sys.settrace(None)
    except SystemExit:
        pass
    except BaseException as e:
        tb = traceback.extract_tb(e.__traceback__)
        line = next((f.lineno for f in reversed(tb) if f.filename == '<main>'), getattr(e, 'lineno', None))
        err = (f'Line {line}: ' if line else '') + type(e).__name__ + (f': {e}' if str(e) else '')
    return err, steps if trace else None
`

let py: PyodideInterface | null = null
let out = ''   // what the screen shows (input values echoed, like a terminal)
let prog = ''  // only what the program printed (used to check tasks)
let taken = 0
const dec = new TextDecoder()
const write = (b: Uint8Array) => { const s = dec.decode(b, { stream: true }); out += s; prog += s; return b.length }

async function boot() {
  try {
    py = await loadPyodide({ indexURL: new URL('/pyodide/', self.location.origin).href })
    py.setStdout({ write })
    py.setStderr({ write })
    py.globals.set('__hsc_take', () => { const s = out.slice(taken); taken = out.length; return s })
    py.runPython(RUNNER)
    post({ type: 'ready' })
  } catch (e) { post({ type: 'fail', error: String(e) }) }
}

const post = (m: Msg) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(m)

self.onmessage = (e: MessageEvent<In>) => {
  if (!py) return
  const { id, code, stdin, trace } = e.data
  out = ''; prog = ''; taken = 0
  let k = 0
  py.setStdin({ stdin: () => { if (k >= stdin.length) return null; const s = stdin[k++]; out += s + '\n'; return s } } as never)
  try {
    const fn = py.globals.get('__hsc_run')
    const r = fn(code, trace)
    const [err, steps] = r.toJs({ create_proxies: false }) as [string | null, [number, [string, string][], string][] | null]
    r.destroy(); fn.destroy()
    post({ type: 'done', id, out, prog, error: err, steps: steps ? steps.map(([line, vars, o]) => ({ line, vars, out: o })) : null })
  } catch (x) { post({ type: 'done', id, out, prog, error: String(x), steps: null }) }
}

boot()
