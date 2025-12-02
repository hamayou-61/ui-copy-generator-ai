// src/i18n/LanguageContext.tsx

import { createContext } from 'preact'
import { useContext, useState, useCallback, useEffect } from 'preact/hooks'
import { h, type ComponentChildren } from 'preact'
import {
  type Language,
  translations,
  type TranslationKey,
} from './translations'

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextType | null>(null)

const STORAGE_KEY = 'ui-copy-generator-language'

type LanguageProviderProps = {
  children: ComponentChildren
}

/**
 * 言語プロバイダーコンポーネント
 * アプリ全体で言語状態を管理する
 */
export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguageState] = useState<Language>('ja')

  // 初期言語をローカルストレージから読み込み
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null
      if (saved === 'ja' || saved === 'en') {
        setLanguageState(saved)
      }
    } catch {
      // localStorage が使えない場合はデフォルト（日本語）のまま
    }
  }, [])

  // 言語を設定し、ローカルストレージに保存
  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // localStorage が使えない場合は無視
    }
  }, [])

  // 翻訳関数
  const t = useCallback(
    (key: TranslationKey): string => {
      return translations[language][key]
    },
    [language],
  )

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

/**
 * 言語コンテキストを使用するフック
 */
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
