import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { load, save } from './store'

export type Lang = 'en' | 'bn'
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'bn', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => load<Lang>('lang', 'bn'))
  useEffect(() => { save('lang', lang); document.documentElement.lang = lang }, [lang])
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)

/** t('English', 'বাংলা') */
export function useT() {
  const { lang } = useContext(Ctx)
  return (en: string, bn: string) => (lang === 'bn' ? bn : en)
}

/** Block of content in both languages */
export function T({ en, bn }: { en: ReactNode; bn: ReactNode }) {
  const { lang } = useContext(Ctx)
  return <>{lang === 'bn' ? bn : en}</>
}
