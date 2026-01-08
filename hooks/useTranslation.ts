'use client'

import { useState, useEffect } from 'react'
import fr from '../locales/fr.json'
import en from '../locales/en.json'

const translations = { fr, en }

export function useTranslation() {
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

  return { t, locale, changeLocale }
}