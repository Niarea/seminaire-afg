'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowUp, Calendar, MapPin } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Pagination from '@/components/pagination'
import Header from '@/components/header'
import { useTranslation } from '../../contexts/TranslationContext'

export default function Agenda() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [activeDay, setActiveDay] = useState('19')
  const { t } = useTranslation()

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

  const AgendaTable = ({ day, sessions }: { day: string, sessions: Array<{time: string, content: string, speaker: string, isBreak?: boolean}> }) => (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl text-slate-800">{t(`agenda.days.${day}`)}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-100">
                <th className="text-left p-4 font-semibold w-40">{t('agenda.schedule')}</th>
                <th className="text-left p-4 font-semibold">{t('agenda.program')}</th>
                <th className="text-left p-4 font-semibold w-48">{t('agenda.speakers')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {sessions.map((session, index) => (
                <tr key={index} className={session.isBreak ? "bg-slate-50" : "hover:bg-slate-50"}>
                  <td className={`p-4 text-sm font-medium ${session.isBreak ? 'text-slate-600' : ''}`}>
                    {session.isBreak ? '' : session.time}
                  </td>
                  <td className={`p-4 text-sm ${session.isBreak ? 'text-slate-600 italic' : session.content.includes('Session') || session.content.includes('Atelier') || session.content.includes('Masterclass') ? 'font-medium' : ''}`}>
                    {session.content}
                  </td>
                  <td className="p-4 text-sm">
                    {session.speaker && !session.isBreak && (
                      <span className="bg-slate-100 px-2 py-1 rounded text-xs">{session.speaker}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-slate-50">
      <Header currentPage="/agenda" />
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-4 flex items-center justify-center gap-3">
            <Calendar className="h-8 w-8 text-emerald-600" />
            {t('agenda.title')}
          </h2>
        </div>
        
        <Tabs value={activeDay} onValueChange={setActiveDay} className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-7 gap-2 rounded-full bg-white/90 p-2 shadow-lg shadow-blue-100/50 mb-10">
            <TabsTrigger value="19" className="rounded-full text-xs font-semibold tracking-wide data-[state=active]:bg-emerald-400 data-[state=active]:text-white">19 Jan</TabsTrigger>
            <TabsTrigger value="20" className="rounded-full text-xs font-semibold tracking-wide data-[state=active]:bg-emerald-400 data-[state=active]:text-white">20 Jan</TabsTrigger>
            <TabsTrigger value="21" className="rounded-full text-xs font-semibold tracking-wide data-[state=active]:bg-emerald-400 data-[state=active]:text-white">21 Jan</TabsTrigger>
            <TabsTrigger value="22" className="rounded-full text-xs font-semibold tracking-wide data-[state=active]:bg-emerald-400 data-[state=active]:text-white">22 Jan</TabsTrigger>
            <TabsTrigger value="23" className="rounded-full text-xs font-semibold tracking-wide data-[state=active]:bg-emerald-400 data-[state=active]:text-white">23 Jan</TabsTrigger>
            <TabsTrigger value="26" className="rounded-full text-xs font-semibold tracking-wide data-[state=active]:bg-emerald-400 data-[state=active]:text-white">26 Jan</TabsTrigger>
            <TabsTrigger value="27" className="rounded-full text-xs font-semibold tracking-wide data-[state=active]:bg-emerald-400 data-[state=active]:text-white">27 Jan</TabsTrigger>
          </TabsList>

          <TabsContent value="19">
            <AgendaTable day="monday19" sessions={[
              {time: "08h30 - 08h45", content: t('agenda.content.welcome'), speaker: "RSSI filiales"},
              {time: "08h45 - 09h", content: t('agenda.content.welcomeWords'), speaker: "DSSI"},
              {time: "09h - 10h", content: t('agenda.content.introduction'), speaker: "DGA & DG DBS"},
              {time: "", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "10h15 - 11h", content: t('agenda.content.roundTable'), speaker: "RSSI filiales"},
              {time: "11h - 12h30", content: t('agenda.content.session1'), speaker: "DSSI"},
              {time: "", content: t('agenda.lunchBreak'), speaker: "", isBreak: true},
              {time: "14h - 15h30", content: t('agenda.content.session2'), speaker: "RSSI filiales"},
              {time: "15h30 - 16h30", content: t('agenda.content.session3'), speaker: "DSSI"},
              {time: "", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "", content: t('agenda.daySummary'), speaker: "", isBreak: true}
            ]} />
          </TabsContent>

          <TabsContent value="20">
            <AgendaTable day="tuesday20" sessions={[
              {time: "08h - 10h", content: t('agenda.content.training1'), speaker: "Cabinet externe - Focus RH"},
              {time: "", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "10h15 - 12h", content: t('agenda.content.training1'), speaker: "Cabinet externe - Focus RH"},
              {time: "", content: t('agenda.lunchBreak'), speaker: "", isBreak: true},
              {time: "14h - 16h30", content: t('agenda.content.training2'), speaker: "Cabinet externe - Focus RH"},
              {time: "", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "", content: t('agenda.daySummary'), speaker: "", isBreak: true}
            ]} />
          </TabsContent>

          <TabsContent value="21">
            <AgendaTable day="wednesday21" sessions={[
              {time: "08h - 10h", content: t('agenda.content.session4'), speaker: "RSSI filiales"},
              {time: "", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "10h15 - 11h15", content: t('agenda.content.masterclass1'), speaker: "DAIG"},
              {time: "11h15 - 12h30", content: t('agenda.content.session5'), speaker: "DSSI Holding & RSSI Filiales"},
              {time: "", content: t('agenda.lunchBreak'), speaker: "", isBreak: true},
              {time: "14h - 15h", content: t('agenda.content.session6'), speaker: "DSSI Holding"},
              {time: "15h - 16h", content: t('agenda.content.session7'), speaker: "DSSI Holding"},
              {time: "16h - 16h30", content: t('agenda.coffeeBreak') + " & " + t('agenda.daySummary'), speaker: "", isBreak: true},
              {time: "16h30 - 18h", content: t('agenda.outdoorActivities'), speaker: "", isBreak: true}
            ]} />
          </TabsContent>

          <TabsContent value="22">
            <AgendaTable day="thursday22" sessions={[
              {time: "08h - 09h", content: t('agenda.content.workshop1'), speaker: "DSSI Holding & RSSI Filiales"},
              {time: "09h - 10h", content: t('agenda.content.session8'), speaker: "DSSI Holding"},
              {time: "", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "10h15 - 12h", content: t('agenda.content.workshop2'), speaker: "RSSI Filiales"},
              {time: "", content: t('agenda.lunchBreak'), speaker: "", isBreak: true},
              {time: "14h - 15h30", content: t('agenda.content.workshop3'), speaker: "RSSI filiales"},
              {time: "15h30 - 16h30", content: t('agenda.content.session9'), speaker: "DSSI Holding"},
              {time: "", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "", content: t('agenda.daySummary'), speaker: "", isBreak: true}
            ]} />
          </TabsContent>

          <TabsContent value="23">
            <AgendaTable day="friday23" sessions={[
              {time: "08h - 09h", content: t('agenda.content.session10'), speaker: "DSSI Holding"},
              {time: "09h - 10h", content: t('agenda.content.masterclass2'), speaker: "DBS"},
              {time: "10h - 10h15", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "10h15 - 12h", content: t('agenda.content.session11'), speaker: "DBS"},
              {time: "12h - 13h30", content: t('agenda.lunchBreak'), speaker: "", isBreak: true},
              {time: "13h30 - 15h", content: t('agenda.content.masterclass3'), speaker: "DSSI Holding"},
              {time: "15h - 16h30", content: t('agenda.content.workshop4'), speaker: "DSSI & RSSI"},
              {time: "16h30 - 17h", content: t('agenda.coffeeBreak') + " & " + t('agenda.daySummary'), speaker: "", isBreak: true}
            ]} />
          </TabsContent>

          <TabsContent value="26">
            <AgendaTable day="monday26" sessions={[
              {time: "08h - 09h", content: t('agenda.content.session12'), speaker: "DSSI Holding"},
              {time: "09h - 10h", content: t('agenda.content.session13'), speaker: "DSSI Holding"},
              {time: "10h - 10h15", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "10h15 - 11h15", content: t('agenda.content.masterclass4'), speaker: "DO"},
              {time: "11h15 - 12h30", content: t('agenda.content.masterclass5'), speaker: "DSSI Holding"},
              {time: "12h - 13h30", content: t('agenda.lunchBreak'), speaker: "", isBreak: true},
              {time: "14h - 15h30", content: t('agenda.content.workshop5'), speaker: "DSSI Holding & RSSI Filiales"},
              {time: "15h30 - 16h", content: t('agenda.coffeeBreak') + " & " + t('agenda.daySummary'), speaker: "", isBreak: true},
              {time: "16h - 18h", content: t('agenda.outdoorActivities'), speaker: "", isBreak: true}
            ]} />
          </TabsContent>

          <TabsContent value="27">
            <AgendaTable day="tuesday27" sessions={[
              {time: "08h - 10h", content: t('agenda.content.session14'), speaker: "DSSI Holding"},
              {time: "10h - 10h15", content: t('agenda.coffeeBreak'), speaker: "", isBreak: true},
              {time: "10h15 - 12h", content: t('agenda.content.finalWords'), speaker: "DSSI Holding"},
              {time: "12h - 13h30", content: t('agenda.lunchBreak'), speaker: "", isBreak: true},
              {time: "14h - 17h", content: t('agenda.outdoorActivities') + " (14h - 17h)", speaker: "", isBreak: true},
              {time: "20h - 23h", content: t('agenda.content.farewell'), speaker: "", isBreak: true}
            ]} />
          </TabsContent>
        </Tabs>
      </div>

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

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50"
          aria-label={t('agenda.backToTop')}
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      
      <Pagination currentPage="/agenda" />
    </div>
  )
}