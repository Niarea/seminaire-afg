'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import fr from '../locales/fr.json'
import en from '../locales/en.json'

const translations = { fr, en }

interface TranslationContextType {
  t: (key: string) => string
  locale: string
  changeLocale: (newLocale: 'fr' | 'en') => void
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined)

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState('fr')
  
  useEffect(() => {
    const savedLocale = localStorage.getItem('locale') || 'fr'
    setLocale(savedLocale)
  }, [])

  const changeLocale = (newLocale: 'fr' | 'en') => {
    setLocale(newLocale)
    localStorage.setItem('locale', newLocale)
  }

  const t = (key: string) => {
    const keys = key.split('.')
    let value: any = translations[locale as keyof typeof translations]
    
    for (const k of keys) {
      value = value?.[k]
    }
    
    return value || key
  }

  return (
    <TranslationContext.Provider value={{ t, locale, changeLocale }}>
      {children}
    </TranslationContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(TranslationContext)
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider')
  }
  return context
}