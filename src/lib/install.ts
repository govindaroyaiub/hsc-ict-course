import { useSyncExternalStore } from 'react'

// Chrome/Edge/Android fire beforeinstallprompt; keep it so a button can open the install dialog later.
type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }
let deferred: BIP | null = null
let installed = matchMedia('(display-mode: standalone)').matches
const subs = new Set<() => void>()
const emit = () => subs.forEach(f => f())

addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e as BIP; emit() })
addEventListener('appinstalled', () => { installed = true; deferred = null; emit() })

let snap = { can: false, installed }
const get = () => {
  if (snap.can !== !!deferred || snap.installed !== installed) snap = { can: !!deferred, installed }
  return snap
}

export function useInstall() {
  const s = useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, get)
  return {
    ...s,
    async install() {
      if (!deferred) return
      await deferred.prompt()
      deferred = null; emit()
    }
  }
}
