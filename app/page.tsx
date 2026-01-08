'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Clock, MapPin, Users, Calendar, ArrowUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Countdown from '@/components/countdown'
import ParticlesBackground from '@/components/particles'
import Pagination from '@/components/pagination'
import Header from '@/components/header'
import { useTranslation } from '../hooks/useTranslation'

export default function Home() {
  const [activeDay, setActiveDay] = useState('19')
  const [showScrollTop, setShowScrollTop] = useState(false)
  const { t } = useTranslation()

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
 

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 text-slate-900">
      <Header currentPage="/" />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-900 text-white">
        <ParticlesBackground className="absolute inset-0 opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(16,185,129,0.35),_transparent_50%)]" />
        <div className="container mx-auto px-4 py-16 lg:py-24 relative">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] items-center">
            <div className="space-y-8 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                {t('common.edition')}
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
                  {t('home.title')}
                  <span className="block text-emerald-200">{t('home.subtitle')}</span>
                </h2>
                <p className="text-lg text-white/80 max-w-xl">
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="/agenda" className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-400/30 transition hover:-translate-y-0.5 hover:bg-emerald-300">
                  {t('home.viewAgenda')}
                </a>
                <a href="/intervenants" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/20">
                  {t('home.meetSpeakers')}
                </a>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-white/80">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2">
                  <Calendar className="h-4 w-4 text-emerald-200" />
                  {t('home.dates')}
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2">
                  <MapPin className="h-4 w-4 text-emerald-200" />
                  {t('home.location')}
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2">
                  <Users className="h-4 w-4 text-emerald-200" />
                  {t('home.speakersCount')}
                </div>
                
              </div>
            </div>
            <div className="space-y-6 animate-fade-up-delay-1">
              <div className="relative">
                <div className="absolute -inset-8 rounded-3xl bg-white/10 blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <Image
                    src="/cyber2.png"
                    alt="Cyberman"
                    width={600}
                    height={500}
                    className="h-80 w-full rounded-2xl object-contain lg:h-96"
                    priority
                  />
                </div>
              </div>
              <Countdown />
            </div>
          </div>
        </div>
      </section>

      <section className="relative -mt-12 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/60 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur animate-fade-up">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('home.strategicAxes')}</h3>
              <p className="text-sm text-slate-600">
                {t('home.strategicItem1')}
              </p>
              <p className="text-sm text-slate-600">
                {t('home.strategicItem2')}
              </p>
              <p className="text-sm text-slate-600">
                {t('home.strategicItem3')}
              </p>
            </div>
            <div className="rounded-2xl border border-white/60 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur animate-fade-up-delay-1">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('home.intensiveWorkshops')}</h3>
              <p className="text-sm text-slate-600">
                {t('home.workshopItem1')}
              </p>
              <p className="text-sm text-slate-600">
                {t('home.workshopItem2')}
              </p>
              <p className="text-sm text-slate-600">
                {t('home.workshopItem3')}
              </p>
              <p className="text-sm text-slate-600">
                {t('home.workshopItem4')}
              </p>
              <p className="text-sm text-slate-600">
                {t('home.workshopItem5')}
              </p>
              <p className="text-sm text-slate-600">
                {t('home.workshopItem6')}
              </p>
              <p className="text-sm text-slate-600">
                {t('home.workshopItem7')}
              </p>
            </div>
            <div className="rounded-2xl border border-white/60 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur animate-fade-up-delay-2">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{t('home.cohesionMoments')}</h3>
              <p className="text-sm text-slate-600">
                {t('home.cohesionItem1')}
              </p>
              <p className="text-sm text-slate-600">
                {t('home.cohesionItem2')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Localisation Section */}
      <section id="localisation" className="relative bg-white py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_rgba(59,130,246,0.08),_transparent_45%)]" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs uppercase tracking-[0.3em] text-emerald-700 mx-auto">
              <MapPin className="h-4 w-4" />
              {t('home.locationSection')}
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mt-4">{t('home.hotelName')}</h2>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <div className="relative group cursor-pointer">
                <a 
                  href="https://maps.app.goo.gl/Kq37Ax8xC1ccAU5E6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="overflow-hidden rounded-lg border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300">
                    <Image
                      src="/map.png"
                      alt="Carte de localisation Assinie"
                      width={400}
                      height={300}
                      className="w-full h-64 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm font-medium">{t('home.viewOnMaps')}</span>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              
              <div className="grid gap-4 grid-cols-1">
                <div className="rounded-2xl border border-white shadow-lg shadow-blue-100/40">
                  <Image
                    src="/Image4.png"
                    alt="Nom de l'hotel"
                    width={320}
                    height={240}
                    className="w-full h-48 object-contain rounded-2xl"
                  />
                </div>
                
              </div>
            </div>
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
      
      {/* Bouton retour en haut */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-emerald-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50"
          aria-label={t('home.backToTop')}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
      
      <Pagination currentPage="/" />
    </div>
  )
}