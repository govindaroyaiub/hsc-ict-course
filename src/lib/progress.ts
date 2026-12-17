import { useSyncExternalStore } from 'react'
import { load, save } from './store'

type Progress = Record<string, boolean>
let state: Progress = load<Progress>('done', {})
const subs = new Set<() => void>()

export function setDone(id: string, done: boolean) {
  state = { ...state, [id]: done }
  save('done', state)
  subs.forEach(f => f())
}

export function useProgress() {
  return useSyncExternalStore(
    f => { subs.add(f); return () => subs.delete(f) },
    () => state
  )
}
