import { useState, useEffect, createContext, useContext, type ReactNode } from 'react'

export type Preferences = {
  en: boolean
  dark: boolean
  setEn: (next: boolean) => void
  setDark: (next: boolean) => void
  tr: (es: string, english: string) => string
}
const Context = createContext<Preferences | null>(null)

function readPreference(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // React still keeps the selection for this visit when storage is blocked.
  }
}

export function usePreferences() {
  return useContext(Context)!
}
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [en, updateEn] = useState(() => {
    const lang = new URLSearchParams(location.search).get('lang')
    if (lang === 'es' || lang === 'en') return lang === 'en'
    return document.documentElement.lang === 'en' || readPreference('portfolio-language') === 'en'
  })
  const [dark, updateDark] = useState(() => readPreference('portfolio-theme') !== 'light')
  function setEn(next: boolean) {
    updateEn(next)
    savePreference('portfolio-language', next ? 'en' : 'es')
  }
  function setDark(next: boolean) {
    updateDark(next)
    savePreference('portfolio-theme', next ? 'dark' : 'light')
  }
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', dark ? '#07151d' : '#eff6f3')
  }, [dark])

  useEffect(() => {
    const lang = en ? 'en' : 'es'
    document.documentElement.lang = lang
    document.title = 'Diego Malasquez | ' + (en ? 'Frontend developer' : 'Desarrollador frontend')
    const url = new URL(location.href)
    if (en || url.searchParams.has('lang')) url.searchParams.set('lang', lang)
    if (url.href !== location.href) history.replaceState(history.state, '', url)
  }, [en])
  return (
    <Context.Provider
      value={{ en, dark, setEn, setDark, tr: (es, english) => (en ? english : es) }}
    >
      {children}
    </Context.Provider>
  )
}
