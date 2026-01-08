'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Pagination from '@/components/pagination'
import Header from '@/components/header'

import { useTranslation } from '../../contexts/TranslationContext'

const activites = [
  {
      nameKey: "jetski",
      dateKey: "wed21",
      image: "/jetski2.jpeg",
    },
    {
      nameKey: "beach",
      dateKey: "fri23",
      image: "/barbecue.jpg",
    },
    {
      nameKey: "museum",
      dateKey: "sat24",
      image: "/fakhury.jpg",
    },
    {
      nameKey: "escape",
      dateKey: "sat24",
      image: "/images.jpg",
    },
    {
      nameKey: "paintball",
      dateKey: "mon26",
      image: "/images-2.jpg",
      
    },
]

export default function ActivitesPage() {
  const { t } = useTranslation()
  
  return (
    <div className="min-h-screen bg-white">
      <Header currentPage="/activites" />

      {/* Activites Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 flex items-center justify-center gap-3">
              <Clock className="h-8 w-8 text-emerald-600" />
              {t('activities.title')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {activites.map((activite, index) => (
              <Card
                key={index}
                className="group overflow-hidden border border-slate-200/80 bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-video relative">
                  <Image
                    src={activite.image}
                    alt={t(`activities.items.${activite.nameKey}`)}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="text-xs bg-emerald-100 text-emerald-700">
                      {t(`activities.dates.${activite.dateKey}`)}
                    </Badge>
                  </div>
                  <CardTitle className="text-sm text-slate-900">{t(`activities.items.${activite.nameKey}`)}</CardTitle>
                </CardHeader>
                <CardContent>
                  
                </CardContent>
              </Card>
            ))}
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
      
      <Pagination currentPage="/activites" />
    </div>
  )
}