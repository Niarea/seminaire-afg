'use client'

import { Bell, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Pagination from '@/components/pagination'
import Header from '@/components/header'
import { useTranslation } from '../../hooks/useTranslation'

export default function NotificationsPage() {
  const { t } = useTranslation()
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-sky-50 to-emerald-50">
      <Header currentPage="/notifications" />

      {/* Notifications Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 flex items-center justify-center gap-3">
              <Bell className="h-8 w-8 text-emerald-600" />
              {t('notifications.title')}
            </h2>
          </div>
          <div className="flex justify-center">
            <Image
              src="/soon.jpg"
              alt={t('notifications.comingSoon')}
              width={400}
              height={300}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-900 via-blue-950 to-emerald-900 text-white py-10">
        <div className="container mx-auto px-4 text-center">
          <Image
            src="/logo-AFG.webp"
            alt="Logo AFG Holding"
            width={120}
            height={40}
            className="h-10 w-auto mx-auto mb-4 brightness-0 invert"
          />
          <p className="text-slate-200 text-sm font-semibold">{t('footer.title')}</p>
          <p className="text-slate-400 text-sm">{t('footer.dates')}</p>
          <div className="mt-4 flex items-center justify-center gap-2 text-slate-400 text-sm">
            <MapPin className="h-4 w-4 text-emerald-400" />
            {t('footer.location')}
          </div>
        </div>
      </footer>
      
      <Pagination currentPage="/notifications" />
    </div>
  )
}