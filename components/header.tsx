'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useTranslation } from '../contexts/TranslationContext'

interface HeaderProps {
  currentPage: string
}

export default function Header({ currentPage }: HeaderProps) {
  const { t, locale, changeLocale } = useTranslation()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  
  const navItems = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.agenda'), path: '/agenda' },
    { name: t('nav.speakers'), path: '/intervenants' },
    { name: t('nav.activities'), path: '/activites' },
    { name: t('nav.documents'), path: '/documents' },
    { name: t('nav.notifications'), path: '/notifications' }
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Image
                src="/logo-AFG.webp"
                alt="Logo AFG Holding"
                width={120}
                height={40}
                className="h-10 w-auto cursor-pointer"
              />
            </Link>
            <div className="leading-tight">
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-600">{t('common.edition')}</p>
              <h1 className="text-lg font-semibold text-slate-900">SEMINAIRE DSSI HOLDING</h1>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className={
                    item.path === currentPage
                      ? "text-blue-600 font-semibold"
                      : "transition hover:text-blue-600"
                  }
                >
                  {item.name}
                </a>
              ))}
            </nav>
            
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
              >
                <Image
                  src={locale === 'fr' ? '/fr.png' : '/gbp.webp'}
                  alt={locale === 'fr' ? 'Français' : 'English'}
                  width={20}
                  height={15}
                  className="rounded-sm"
                />
                <span className="text-sm font-medium text-gray-700">
                  {locale === 'fr' ? 'FR' : 'EN'}
                </span>
                <svg className={`w-4 h-4 text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <button
                    onClick={() => {
                      changeLocale('fr')
                      setIsDropdownOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-gray-50 rounded-t-lg ${
                      locale === 'fr' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                    }`}
                  >
                    <Image src="/fr.png" alt="Français" width={20} height={15} className="rounded-sm" />
                    Français
                  </button>
                  <button
                    onClick={() => {
                      changeLocale('en')
                      setIsDropdownOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-gray-50 rounded-b-lg ${
                      locale === 'en' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                    }`}
                  >
                    <Image src="/gbp.webp" alt="English" width={20} height={15} className="rounded-sm" />
                    English
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}