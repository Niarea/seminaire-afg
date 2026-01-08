'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslation } from '../contexts/TranslationContext'

const TARGET_DATE = new Date('2026-01-19T08:00:00')

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const getTimeLeft = (): TimeLeft => {
  const now = new Date().getTime()
  const distance = Math.max(TARGET_DATE.getTime() - now, 0)

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((distance % (1000 * 60)) / 1000),
  }
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)
  const totalDaysRef = useRef(1)
  const { t } = useTranslation()

  useEffect(() => {
    setMounted(true)
    const initialTime = getTimeLeft()
    totalDaysRef.current = Math.max(initialTime.days, 1)
    setTimeLeft(initialTime)

    const updateTime = () => {
      const nextTime = getTimeLeft()
      if (nextTime.days > totalDaysRef.current) {
        totalDaysRef.current = nextTime.days
      }
      setTimeLeft(nextTime)
    }

    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-200">{t('countdown.comingSoon')}</p>
            <p className="text-sm text-white/70">{t('countdown.date')}</p>
          </div>
          <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white/70">
            DSSI
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[t('countdown.days'), t('countdown.hours'), t('countdown.minutes'), t('countdown.seconds')].map((label) => (
            <div key={label} className="rounded-2xl p-[1px] bg-gradient-to-r from-emerald-500/20 to-blue-500/20">
              <div className="rounded-[15px] bg-slate-950/60 px-3 py-4 text-center">
                <div className="text-3xl font-semibold tabular-nums text-white">--</div>
                <div className="mt-1 text-[0.65rem] uppercase tracking-[0.35em] text-emerald-200">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const units = [
    { label: t('countdown.days'), value: timeLeft.days, max: totalDaysRef.current },
    { label: t('countdown.hours'), value: timeLeft.hours, max: 24 },
    { label: t('countdown.minutes'), value: timeLeft.minutes, max: 60 },
    { label: t('countdown.seconds'), value: timeLeft.seconds, max: 60 },
  ]

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-200">{t('countdown.comingSoon')}</p>
          <p className="text-sm text-white/70">{t('countdown.date')}</p>
        </div>
        <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white/70">
          DSSI
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {units.map((unit) => {
          const progress = Math.min((unit.value / Math.max(unit.max, 1)) * 100, 100)
          const ringStyle = {
            background: `conic-gradient(from 90deg, rgba(16, 185, 129, 0.9) ${progress}%, rgba(255, 255, 255, 0.12) 0)`,
          }

          return (
            <div key={unit.label} className="rounded-2xl p-[1px]" style={ringStyle}>
              <div className="rounded-[15px] bg-slate-950/60 px-3 py-4 text-center">
                <div className="text-3xl font-semibold tabular-nums text-white">
                  {unit.value.toString().padStart(2, '0')}
                </div>
                <div className="mt-1 text-[0.65rem] uppercase tracking-[0.35em] text-emerald-200">
                  {unit.label}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      
    </div>
  )
}