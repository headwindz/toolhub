'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { chinese } from '@/constants/chinese'

const Language = createContext({ zh: false, toggle: () => {} })
const translate = (text: string) => Object.hasOwn(chinese, text) ? chinese[text] : text
const identity = (text: string) => text

export function useLanguage() {
  const { zh, toggle } = useContext(Language)
  return { zh, toggle, t: zh ? translate : identity }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [zh, setZh] = useState(false)
  useEffect(() => {
    function read(event?: StorageEvent) {
      if (event?.key && event.key !== 'toolhub-language') return
      try {
        setZh(localStorage.getItem('toolhub-language') === 'zh-CN')
      } catch {
        // Keep the current language when storage is unavailable.
      }
    }
    read()
    window.addEventListener('storage', read)
    return () => window.removeEventListener('storage', read)
  }, [])

  useEffect(() => {
    document.documentElement.lang = zh ? 'zh-CN' : 'en'
    document.title = zh ? 'Toolhub - 免费在线工具' : 'Toolhub - Free Online Utility Tools'
  }, [zh])

  function toggle() {
    setZh(!zh)
    try {
      localStorage.setItem('toolhub-language', zh ? 'en' : 'zh-CN')
    } catch {
      // The switch still works for this session.
    }
  }

  return <Language.Provider value={{ zh, toggle }}>{children}</Language.Provider>
}
