const KEY = 'hscict.v1.'

export function load<T>(k: string, fallback: T): T {
  try {
    const v = localStorage.getItem(KEY + k)
    return v == null ? fallback : (JSON.parse(v) as T)
  } catch { return fallback }
}

export function save(k: string, v: unknown) {
  try { localStorage.setItem(KEY + k, JSON.stringify(v)) } catch { /* storage unavailable */ }
}
