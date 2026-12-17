import { useEffect, useState } from 'react'

/** true on laptop/desktop sized screens */
export function useWide(min = 900) {
  const q = `(min-width: ${min}px)`
  const [wide, setWide] = useState(() => matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q)
    const f = () => setWide(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [q])
  return wide
}
