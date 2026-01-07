'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Clock, Users, ChevronRight, ArrowUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [activeTab, setActiveTab] = useState('agenda')

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (showSplash) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-600 flex items-center justify-center cursor-pointer relative overflow-hidden"
        onClick={() => setShowSplash(false)}
      >
        {/* Floating Animation Background */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 3}s`
              }}
            />
          ))}
          {[...Array(20)].map((_, i) => (
            <div
              key={`wave-${i}`}
              className="absolute bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${10 + Math.random() * 20}px`,
                height: `${10 + Math.random() * 20}px`,
                animation: `wave ${4 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 4}s`
              }}
            />
          ))}
        </div>
        
        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) translateX(0px); }
            25% { transform: translateY(-10px) translateX(5px); }
            50% { transform: translateY(-5px) translateX(-5px); }
            75% { transform: translateY(-15px) translateX(3px); }
          }
          @keyframes wave {
            0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.2; }
            50% { transform: scale(1.2) rotate(180deg); opacity: 0.4; }
          }
        `}</style>
        
        <div className="text-center text-white px-4 relative z-10">
          <div className="mb-8">
            <Image
              src="/logo-AFG.webp"
              alt="AFG Bank Logo"
              width={200}
              height={80}
              className="h-16 w-auto mx-auto mb-8"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Séminaire DSSI
          </h1>
          <p className="text-2xl md:text-3xl mb-8 text-blue-100">
            19 - 27 Janvier 2026
          </p>
          <div className="flex items-center justify-center gap-2 text-lg text-blue-100 animate-pulse">
            <span>Cliquez pour accéder à l'agenda</span>
            <ChevronRight className="h-5 w-5" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Image
            src="/logo-AFG.webp"
            alt="AFG Bank Logo"
            width={120}
            height={40}
            className="h-10 w-auto cursor-pointer"
            onClick={() => setShowSplash(true)}
          />
          <nav className="flex gap-6">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setActiveTab('agenda') }}
              className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                activeTab === 'agenda' ? 'text-blue-600' : 'text-slate-600'
              }`}
            >
              Agenda
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setActiveTab('activites') }}
              className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                activeTab === 'activites' ? 'text-blue-600' : 'text-slate-600'
              }`}
            >
              Activités
            </a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-2 text-slate-900">Séminaire DSSI</h1>
        <p className="text-center text-slate-600 mb-8">19 - 27 Janvier 2026</p>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="agenda">Agenda du Séminaire</TabsTrigger>
            <TabsTrigger value="activites">Activités Extérieures</TabsTrigger>
          </TabsList>

          <TabsContent value="agenda" className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-emerald-50 p-6 rounded-lg mb-6">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-semibold text-slate-800">Programme du Séminaire</h2>
              </div>
              <p className="text-slate-600">Du 19 au 27 janvier 2026 - 7 jours de formation et d'échanges</p>
            </div>
            
            <Card className="shadow-sm">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                        <th className="text-left p-4 font-semibold w-32">Jour</th>
                        <th className="text-left p-4 font-semibold w-40">Horaire</th>
                        <th className="text-left p-4 font-semibold">Programme</th>
                        <th className="text-left p-4 font-semibold w-48">Intervenants</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-semibold text-blue-700 bg-blue-50">19/01/2026</td>
                        <td className="p-4 text-sm text-slate-600 font-medium">08h30 - 08h45</td>
                        <td className="p-4 text-sm text-slate-700">Accueil et installation des participants</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">RSSI filiales</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">08h45 - 09h</td>
                        <td className="p-4 text-sm text-slate-700">Mots de bienvenue aux participants et lancement du séminaire</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">09h - 10h</td>
                        <td className="p-4 text-sm text-slate-700">Introduction et mot de la Direction Générale Holding</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DGA & DG DBS</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">10h15 - 11h</td>
                        <td className="p-4 text-sm text-slate-700">Présentation de chaque participant (RSSI)</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">RSSI filiales</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">11h - 12h30</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 1 : Présentation du Schéma Directeur Cyber 2026 - 2030</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI</span></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Pause déjeuner (01h30min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">14h - 15h30</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 2 : Bilan des activités Sécurité de l'année incluant les métriques sécurité ainsi que des perspectives de l'année 2026 (3x filiales)</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">RSSI filiales</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">15h30 - 16h30</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 3 : Présentation du processus, des 20 sous-processus et 97 activités Cyber</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-slate-100 border-l-4 border-slate-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-slate-700"></td>
                        <td className="p-4 text-sm font-medium text-slate-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                          Synthèse de la journée
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-semibold text-blue-700 bg-blue-50">20/01/2026</td>
                        <td className="p-4 text-sm text-slate-600 font-medium">08h - 10h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Formation : Transformation Culturelle & Organisationnelle - Accompagner la mutation des pratiques, valeurs et postures</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">Cabinet externe</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">10h - 12h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Formation : Transformation Culturelle & Organisationnelle - Accompagner la mutation des pratiques, valeurs et postures</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">Cabinet externe</span></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Pause déjeuner (01h30min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">14h - 16h30</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Formation : Exercice d'analyse des risques Sécurité - Cas d'utilisation</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">Cabinet externe</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-slate-100 border-l-4 border-slate-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-slate-700"></td>
                        <td className="p-4 text-sm font-medium text-slate-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                          Synthèse de la journée
                        </td>
                        <td className="p-4"></td>
                      </tr>

                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-semibold text-blue-700 bg-blue-50">21/01/2026</td>
                        <td className="p-4 text-sm text-slate-600 font-medium">08h - 10h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 4 : Bilan des activités Sécurité de l'année incluant les métriques sécurité ainsi que des perspectives de l'année 2026 (4x filiales)</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">RSSI filiales</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">10h15 - 12h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 5 : Conformité réglementaire Cyber : État d'avancement PCI-DSS, Retex CSP SWIFT, Initiation à l'ISO 27001</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span>, <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">RSSI Filiales</span></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Pause déjeuner (01h30min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">14h - 15h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 6 : Démarche Sec By Design (Analyse des risques, Pentest)</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">15h - 16h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 7 : Demos Sécurité offensive</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-slate-100 border-l-4 border-slate-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-slate-700"></td>
                        <td className="p-4 text-sm font-medium text-slate-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                          Synthèse de la journée
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-semibold text-emerald-700">16h - 18h</td>
                        <td className="p-4 text-sm font-semibold text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Activités en extérieur
                        </td>
                        <td className="p-4"></td>
                      </tr>

                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-semibold text-blue-700 bg-blue-50">22/01/2026</td>
                        <td className="p-4 text-sm text-slate-600 font-medium">08h - 09h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Atelier 1 : Exercice d'analyse des risques Sécurité - Cas d'utilisation</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span>, <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">RSSI Filiales</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">09h - 10h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 8 : Cartographie des risques IT/Cyber (Norme ISO 27005)</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">10h - 12h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Atelier 2 : Schéma Directeur des filiales</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">RSSI filiales</span></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Pause déjeuner (01h30min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">14h - 15h30</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Atelier 3 : Schéma Directeur des filiales</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">RSSI filiales</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">15h30 - 16h30</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 9 : PCA Cyber</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-slate-100 border-l-4 border-slate-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-slate-700"></td>
                        <td className="p-4 text-sm font-medium text-slate-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                          Synthèse de la journée
                        </td>
                        <td className="p-4"></td>
                      </tr>

                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-semibold text-blue-700 bg-blue-50">23/01/2026</td>
                        <td className="p-4 text-sm text-slate-600 font-medium">08h - 09h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 10 : Outils de sécurité à acquérir par la DSSI</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">09h - 10h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Masterclass 1 : Outils et dispositifs Sécurité existants sur le cloud et l'infra des filiales</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">DBS - José</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">10h15 - 12h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Masterclass 2 : Suivi des recommandations et sécurisation de l'AD</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">DBS - Dieudonné / Nicaise</span></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Pause déjeuner (01h30min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">14h - 16h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Atelier 4 : Cybersécurité & IA - Partie 1 (exercices à proposer)</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">DBS - Dieudonné / Nicaise</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-slate-100 border-l-4 border-slate-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-slate-700"></td>
                        <td className="p-4 text-sm font-medium text-slate-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                          Synthèse de la journée
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-semibold text-emerald-700">16h - 18h</td>
                        <td className="p-4 text-sm font-semibold text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Activités en extérieur
                        </td>
                        <td className="p-4"></td>
                      </tr>

                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-semibold text-blue-700 bg-blue-50">26/01/2026</td>
                        <td className="p-4 text-sm text-slate-600 font-medium">08h - 09h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 11 : Présentation des rendez-vous de la DSSI Holding & Filiales</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">09h - 10h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 12 : Comitologie & pilotage SSI</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">10h15 - 12h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Masterclass 3 : Directions des opérations & Audit IT</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">DO & DIAG</span></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Pause déjeuner (01h30min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">14h - 16h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Atelier 5 : Cybersécurité & IA - Partie 2 (Présentation des résultats des exercices)</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">DBS - Dieudonné / Nicaise</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-slate-100 border-l-4 border-slate-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-slate-700"></td>
                        <td className="p-4 text-sm font-medium text-slate-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                          Synthèse de la journée
                        </td>
                        <td className="p-4"></td>
                      </tr>

                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-semibold text-blue-700 bg-blue-50">27/01/2026</td>
                        <td className="p-4 text-sm text-slate-600 font-medium">08h - 10h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Session de travail 13 : Synthèse des travaux du séminaire</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span></td>
                      </tr>
                      <tr className="bg-blue-50 border-l-4 border-blue-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-blue-700"></td>
                        <td className="p-4 text-sm font-medium text-blue-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          Pause café (15min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="hover:bg-slate-50 transition-colors">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm text-slate-600 font-medium">10h15 - 12h</td>
                        <td className="p-4 text-sm text-slate-700 font-medium">Bilan et mot de fin de la DSSI</td>
                        <td className="p-4 text-sm text-slate-600"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">DSSI Holding</span></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700"></td>
                        <td className="p-4 text-sm font-medium text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Pause déjeuner (01h30min)
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-semibold text-emerald-700">14h - 17h</td>
                        <td className="p-4 text-sm font-semibold text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Activités en extérieur
                        </td>
                        <td className="p-4"></td>
                      </tr>
                      <tr className="bg-emerald-50 border-l-4 border-emerald-400">
                        <td className="p-4"></td>
                        <td className="p-4 text-sm font-semibold text-emerald-700">20h - 23h</td>
                        <td className="p-4 text-sm font-semibold text-emerald-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                          Diner de fin du séminaire
                        </td>
                        <td className="p-4"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activites">
                      <div className="grid md:grid-cols-2 gap-6">
                        <Card className="overflow-hidden">
                          <div className="aspect-video relative bg-slate-200">
                            <Image
                              src="/jetski.jpg"
                              alt="Jet Ski"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardHeader>
                            <div className="flex items-center justify-between mb-2">
                              <CardTitle className="text-lg">Jet Ski</CardTitle>
                              <Badge>Mardi 20/01</Badge>
                            </div>
                            <CardDescription>Sensations fortes garanties</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-emerald-600 font-semibold">Montant unitaire : Au choix</p>
                          </CardContent>
                        </Card>
          
                        <Card className="overflow-hidden">
                          <div className="aspect-video relative bg-slate-200">
                            <Image
                              src="/paintball.jpg"
                              alt="Balade Lagunaire + Paintball"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardHeader>
                            <div className="flex items-center justify-between mb-2">
                              <CardTitle className="text-lg">Balade Lagunaire + Paintball</CardTitle>
                              <Badge>Mercredi 21/01</Badge>
                            </div>
                            <CardDescription>Découverte et aventure</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-blue-600 font-semibold">Montant unitaire : 30 000 FCFA</p>
                          </CardContent>
                        </Card>
          
                        <Card className="overflow-hidden">
                          <div className="aspect-video relative bg-slate-200">
                            <Image
                              src="/barbecue.jpg"
                              alt="Plage, Feu de Camp, Barbecue"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardHeader>
                            <div className="flex items-center justify-between mb-2">
                              <CardTitle className="text-lg">Plage, Feu de Camp, Barbecue</CardTitle>
                              <Badge>Vendredi 23/01</Badge>
                            </div>
                            <CardDescription>Moment convivial en équipe</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-emerald-600 font-semibold">Montant unitaire : Holding</p>
                          </CardContent>
                        </Card>
          
                        <Card className="overflow-hidden">
                          <div className="aspect-video relative bg-slate-200">
                            <Image
                              src="/musee.jpg"
                              alt="Musée - Galerie - Escape Game"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardHeader>
                            <div className="flex items-center justify-between mb-2">
                              <CardTitle className="text-lg">Musée - Galerie - Escape Game</CardTitle>
                              <Badge>Samedi 24/01</Badge>
                            </div>
                            <CardDescription>Culture et divertissement</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-blue-600 font-semibold">Montant unitaire : Holding (15 000 FCFA) + au choix</p>
                          </CardContent>
                        </Card>
          
                        <Card className="overflow-hidden">
                          <div className="aspect-video relative bg-slate-200">
                            <Image
                              src="/divers.jpg"
                              alt="Activités Proposées"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardHeader>
                            <div className="flex items-center justify-between mb-2">
                              <CardTitle className="text-lg">Activités Diverses</CardTitle>
                              <Badge>Dimanche 25/01</Badge>
                            </div>
                            <CardDescription>Jet ski, fabrication de pagne</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-emerald-600 font-semibold">Montant unitaire : Au choix</p>
                          </CardContent>
                        </Card>
                      </div>
          </TabsContent>
        </Tabs>
      </div>
        <footer className="bg-slate-900 text-slate-300 py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <Image
              src="/logo-AFG.webp"
              alt="AFG Bank Logo"
              width={100}
              height={40}
              className="h-8 w-auto mx-auto mb-4 brightness-0 invert"
            />
            <p className="text-sm text-slate-400">
              &copy; 2026 AFG HOLDING - Séminaire DSSI
            </p>
          </div>
        </footer>

        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50"
            aria-label="Retour en haut"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}
    </div>
  )
}