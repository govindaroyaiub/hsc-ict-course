import { useEffect, useState } from 'react'

/** Counter that increases every `ms`; frozen when reduced motion is on */
export function useTick(ms: number) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setN(x => x + 1), ms)
    return () => clearInterval(id)
  }, [ms])
  return n
}
