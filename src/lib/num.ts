// Exact number-base maths with BigInt. Fractions are kept as fn/fd.
export const D = '0123456789ABCDEF'
export const BASES = [2, 8, 10, 16] as const
export type Base = (typeof BASES)[number]
export const NAME: Record<number, [string, string]> = {
  2: ['Binary', 'বাইনারি'], 8: ['Octal', 'অক্টাল'], 10: ['Decimal', 'দশমিক'], 16: ['Hexadecimal', 'হেক্সাডেসিমাল']
}

export type Num = { int: bigint; fn: bigint; fd: bigint }

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
export const sup = (n: number | bigint) => String(n).split('').map(c => SUP[c] ?? c).join('')

/** Split user text into integer + fraction digits and an optional base from a 0x/0b/0o prefix. */
export function clean(s: string): { i: string; f: string; base: number | null; dot: boolean } {
  let t = s.toUpperCase().replace(/[\s_]/g, '')
  let base: number | null = null
  const m = t.match(/^0([XBO])(.*)$/)
  if (m) { base = { X: 16, B: 2, O: 8 }[m[1] as 'X' | 'B' | 'O']; t = m[2] }
  const dot = t.includes('.')
  const [i = '', f = ''] = t.split('.')
  return { i, f, base, dot }
}

export const digitOk = (c: string, b: number) => { const v = D.indexOf(c); return v >= 0 && v < b }
export const allOk = (s: string, b: number) => [...s].every(c => digitOk(c, b))
export const firstBad = (s: string, b: number) => [...s].find(c => !digitOk(c, b))

export function parseInt(s: string, b: number): bigint {
  let n = 0n
  for (const c of s) n = n * BigInt(b) + BigInt(D.indexOf(c))
  return n
}

export function parseNum(i: string, f: string, b: number): Num {
  return { int: parseInt(i || '0', b), fn: f ? parseInt(f, b) : 0n, fd: BigInt(b) ** BigInt(f.length) }
}

export const intStr = (n: bigint, b: number) => n.toString(b).toUpperCase()

export type MulRow = { before: bigint; prod: bigint; digit: number }

/** Fraction fn/fd written in base b by repeated multiplication. */
export function fracDigits(fn: bigint, fd: bigint, b: number, max = 12) {
  const rows: MulRow[] = []
  let n = fn
  let digits = ''
  while (n > 0n && digits.length < max) {
    const prod = n * BigInt(b)
    const d = Number(prod / fd)
    rows.push({ before: n, prod, digit: d })
    digits += D[d]
    n = prod % fd
  }
  return { digits, rows, exact: n === 0n }
}

/** Exact decimal text of the rational n/d (terminating when d is a power of 2 or 10). */
export function ratStr(n: bigint, d: bigint, max = 40) {
  const ip = n / d
  const f = fracDigits(n % d, d, 10, max)
  return f.digits ? `${ip}.${f.digits}${f.exact ? '' : '…'}` : `${ip}`
}

/** Whole number in base b, with fraction cut at max digits. */
export function fmtNum(x: Num, b: number, max = 12) {
  const f = fracDigits(x.fn, x.fd, b, max)
  return { s: intStr(x.int, b) + (f.digits ? '.' + f.digits : ''), exact: f.exact, frac: f.digits }
}

export const bitsPer = (b: number) => (b === 8 ? 3 : 4)

export function chunk(s: string, k: number) {
  const out: string[] = []
  for (let i = 0; i < s.length; i += k) out.push(s.slice(i, i + k))
  return out
}

export const padLeft = (s: string, k: number) => s.padStart(Math.ceil(s.length / k) * k, '0')
export const padRight = (s: string, k: number) => s.padEnd(Math.ceil(s.length / k) * k, '0')

/** Random integer in [lo, hi] */
export const rnd = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1))
