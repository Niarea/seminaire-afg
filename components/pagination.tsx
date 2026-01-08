'use client'

import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from '../contexts/TranslationContext'

interface PaginationProps {
  currentPage: string
}

export default function Pagination({ currentPage }: PaginationProps) {
  const { t } = useTranslation()
  
  const pages = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.agenda'), path: '/agenda' },
    { name: t('nav.speakers'), path: '/intervenants' },
    { name: t('nav.activities'), path: '/activites' },
    { name: t('nav.documents'), path: '/documents' },
    { name: t('nav.notifications'), path: '/notifications' }
  ]
  
  const currentIndex = pages.findIndex(page => page.path === currentPage)
  const prevPage = currentIndex > 0 ? pages[currentIndex - 1] : null
  const nextPage = currentIndex < pages.length - 1 ? pages[currentIndex + 1] : null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-white/20">
        {prevPage && (
          <Link
            href={prevPage.path}
            className="flex items-center gap-1 px-3 py-1 rounded-full bg-blue-500 text-white text-sm hover:bg-blue-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            {prevPage.name}
          </Link>
        )}
        
        <div className="flex gap-1">
          {pages.map((page, index) => (
            <Link
              key={page.path}
              href={page.path}
              className={`w-2 h-2 rounded-full transition-colors ${
                page.path === currentPage 
                  ? 'bg-blue-600' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              title={page.name}
            />
          ))}
        </div>

        {nextPage && (
          <Link
            href={nextPage.path}
            className="flex items-center gap-1 px-3 py-1 rounded-full bg-blue-500 text-white text-sm hover:bg-blue-600 transition-colors"
          >
            {nextPage.name}
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  )
}