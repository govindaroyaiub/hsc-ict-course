// Boolean expression parser, evaluator, truth tables, SOP/POS and minimisation.
// Syntax: variables A–Z, 0/1, + OR, . * · AND (or juxtaposition AB), ' or ¯ after = NOT, ! or ~ before = NOT, ^ ⊕ XOR, ( ).
export type Ast =
  | { k: 'var'; n: string }
  | { k: 'const'; v: 0 | 1 }
  | { k: 'not'; a: Ast }
  | { k: 'and' | 'or' | 'xor'; xs: Ast[] }

export class ParseError extends Error {}

export function parse(src: string): Ast {
  const s = src.replace(/\s+/g, '').toUpperCase().replace(/[·×*]/g, '.').replace(/⊕/g, '^').replace(/[̅¯’`]/g, "'")
  let i = 0
  const peek = () => s[i]
  const fail = (m: string): never => { throw new ParseError(m) }

  function expr(): Ast { // OR level
    const xs = [xor()]
    while (peek() === '+') { i++; xs.push(xor()) }
    return xs.length > 1 ? { k: 'or', xs } : xs[0]
  }
  function xor(): Ast {
    const xs = [term()]
    while (peek() === '^') { i++; xs.push(term()) }
    return xs.length > 1 ? { k: 'xor', xs } : xs[0]
  }
  function term(): Ast { // AND level, explicit . or implicit
    const xs = [factor()]
    for (;;) {
      if (peek() === '.') { i++; xs.push(factor()); continue }
      const c = peek()
      if (c && (/[A-Z01(!~]/.test(c))) { xs.push(factor()); continue }
      break
    }
    return xs.length > 1 ? { k: 'and', xs } : xs[0]
  }
  function factor(): Ast {
    let a: Ast
    const c = peek()
    if (c === '!' || c === '~') { i++; return { k: 'not', a: factor() } }
    if (c === '(') {
      i++; a = expr()
      if (peek() !== ')') fail('missing )')
      i++
    } else if (c && /[A-Z]/.test(c)) { i++; a = { k: 'var', n: c } }
    else if (c === '0' || c === '1') { i++; a = { k: 'const', v: c === '1' ? 1 : 0 } }
    else fail(c ? `unexpected "${c}"` : 'expression ends too early')
    while (peek() === "'") { i++; a = { k: 'not', a: a! } }
    return a!
  }
  if (!s) fail('empty')
  const r = expr()
  if (i < s.length) fail(`unexpected "${s[i]}"`)
  return r
}

export type Env = Record<string, number>

export function evaluate(a: Ast, env: Env): number {
  switch (a.k) {
    case 'var': return env[a.n] ? 1 : 0
    case 'const': return a.v
    case 'not': return evaluate(a.a, env) ? 0 : 1
    case 'and': return a.xs.every(x => evaluate(x, env)) ? 1 : 0
    case 'or': return a.xs.some(x => evaluate(x, env)) ? 1 : 0
    case 'xor': return a.xs.reduce((p, x) => p ^ evaluate(x, env), 0)
  }
}

export function vars(a: Ast, out = new Set<string>()): string[] {
  if (a.k === 'var') out.add(a.n)
  else if (a.k === 'not') vars(a.a, out)
  else if (a.k !== 'const') a.xs.forEach(x => vars(x, out))
  return [...out].sort()
}

/** Rows of a truth table for the given variables: env per row, MSB first */
export function rows(vs: string[]): Env[] {
  return Array.from({ length: 2 ** vs.length }, (_, r) =>
    Object.fromEntries(vs.map((v, k) => [v, (r >> (vs.length - 1 - k)) & 1])))
}

const BAR = '̅'
/** Overline every character: A → A̅ */
export const bar = (s: string) => [...s].map(c => c + BAR).join('')

/** Pretty text with overbars for NOT */
export function show(a: Ast, parent: 'or' | 'and' | 'xor' | 'top' = 'top'): string {
  switch (a.k) {
    case 'var': return a.n
    case 'const': return String(a.v)
    case 'not': return a.a.k === 'var' || a.a.k === 'const' ? bar(show(a.a)) : `(${show(a.a)})'`
    case 'and': return a.xs.map(x => show(x, 'and')).join('.')
    case 'or': { const s = a.xs.map(x => show(x, 'or')).join(' + '); return parent === 'top' || parent === 'or' ? s : `(${s})` }
    case 'xor': { const s = a.xs.map(x => show(x, 'xor')).join(' ⊕ '); return parent === 'top' ? s : `(${s})` }
  }
}

export function minterm(vs: string[], r: number) {
  return vs.map((v, k) => ((r >> (vs.length - 1 - k)) & 1 ? v : bar(v))).join('')
}
export function maxterm(vs: string[], r: number) {
  return '(' + vs.map((v, k) => ((r >> (vs.length - 1 - k)) & 1 ? bar(v) : v)).join(' + ') + ')'
}

export function sop(vs: string[], out: number[]) {
  const t = out.map((o, r) => (o ? minterm(vs, r) : '')).filter(Boolean)
  return t.length ? t.join(' + ') : '0'
}
export function pos(vs: string[], out: number[]) {
  const t = out.map((o, r) => (o ? '' : maxterm(vs, r))).filter(Boolean)
  return t.length ? t.join('') : '1'
}

/** Minimal SOP by Quine–McCluskey + greedy cover (fine for ≤ 4 variables) */
export function minimize(vs: string[], out: number[]) {
  const n = vs.length
  const ones = out.map((o, r) => (o ? r : -1)).filter(r => r >= 0)
  if (!ones.length) return '0'
  if (ones.length === out.length) return '1'
  type Imp = { bits: string; covers: number[] }
  let cur: Imp[] = ones.map(r => ({ bits: r.toString(2).padStart(n, '0'), covers: [r] }))
  const primes: Imp[] = []
  while (cur.length) {
    const used = new Set<number>(), next = new Map<string, Imp>()
    for (let i = 0; i < cur.length; i++) for (let j = i + 1; j < cur.length; j++) {
      const a = cur[i].bits, b = cur[j].bits
      let diff = -1, cnt = 0
      for (let k = 0; k < n; k++) if (a[k] !== b[k]) { cnt++; diff = k }
      if (cnt === 1 && a[diff] !== '-' && b[diff] !== '-') {
        const bits = a.slice(0, diff) + '-' + a.slice(diff + 1)
        used.add(i); used.add(j)
        if (!next.has(bits)) next.set(bits, { bits, covers: [...new Set([...cur[i].covers, ...cur[j].covers])] })
      }
    }
    cur.forEach((c, i) => { if (!used.has(i) && !primes.some(p => p.bits === c.bits)) primes.push(c) })
    cur = [...next.values()]
  }
  const left = new Set(ones), pick: Imp[] = []
  // essential primes first, then greedy
  for (const m of ones) {
    const cov = primes.filter(p => p.covers.includes(m))
    if (cov.length === 1 && !pick.includes(cov[0])) { pick.push(cov[0]); cov[0].covers.forEach(c => left.delete(c)) }
  }
  while (left.size) {
    const best = primes.reduce((a, b) => (b.covers.filter(c => left.has(c)).length > a.covers.filter(c => left.has(c)).length ? b : a))
    pick.push(best); best.covers.forEach(c => left.delete(c))
  }
  return pick.map(p => [...p.bits].map((c, k) => (c === '-' ? '' : c === '1' ? vs[k] : bar(vs[k]))).join('') || '1').join(' + ')
}
