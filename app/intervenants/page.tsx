'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Users, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import Pagination from '@/components/pagination'
import Header from '@/components/header'
import { useTranslation } from '../../contexts/TranslationContext'

const intervenants = [
  {
      nom: "Adama OUATTARA",
      roleKey: "adamaOuattara",
      photo: "/int1.png"
    },
    {
      nom: "De Ghimelle KARABOUE",
      roleKey: "ghimelleKaraboue",
      photo: "/int4.png"
    },
    {
      nom: "Gaby NGONGO",
      roleKey: "gabyNgongo",
      photo: "/int2.png"
    },
    {
      nom: "Marc-André ESSI",
      roleKey: "marcAndreEssi",
      photo: "/int6.png"
    },
    {
      nom: "Ghislain MALAN",
      roleKey: "ghislainMalan",
      photo: "/int3.png"
    },
    
    {
      nom: "Raphaël TCHOMNOU",
      roleKey: "raphaelTchomnou",
      photo: "/int5.png"
    },
]

export default function IntervenantsPage() {
  const { t } = useTranslation()
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-sky-50 to-emerald-50">
      <Header currentPage="/intervenants" />

      {/* Intervenants Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4 flex items-center justify-center gap-3">
              <Users className="h-8 w-8 text-emerald-600" />
              {t('speakers.title')}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {intervenants.map((intervenant, index) => (
              <Card
                key={index}
                className="group text-center border border-white/80 bg-white/90 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full ring-4 ring-emerald-100">
                    <Image
                      src={intervenant.photo}
                      alt={intervenant.nom}
                      width={80}
                      height={80}
                      className="h-full w-full"
                    />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    {intervenant.nom}
                  </h3>
                  <div className="text-emerald-600 text-sm font-medium">
                    {intervenant.roleKey === "raphaelTchomnou" ? (
                      <>
                        <div>{t('speakers.roles.raphaelTchomnou.ceo')}</div>
                        <div>{t('speakers.roles.raphaelTchomnou.coach')}</div>
                        <div>{t('speakers.roles.raphaelTchomnou.speaker')}</div>
                      </>
                    ) : (
                      <p>{t(`speakers.roles.${intervenant.roleKey}`)}</p>
                    )}
                  </div>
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
      
      <Pagination currentPage="/intervenants" />
    </div>
  )
}