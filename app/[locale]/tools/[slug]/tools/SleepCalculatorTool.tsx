'use client'
import { useState } from 'react'

export default function SleepCalculatorTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [mode, setMode] = useState<'wakeup' | 'bedtime'>('wakeup')
  const [time, setTime] = useState('07:00')
  const [results, setResults] = useState<string[]>([])

  const calculate = () => {
    const [h, m] = time.split(':').map(Number)
    const totalMins = h * 60 + m
    const cycleMins = 90
    const fallAsleepMins = 15
    const times: string[] = []

    for (let cycles = 6; cycles >= 3; cycles--) {
      let targetMins: number
      if (mode === 'wakeup') {
        // Given wake-up time, calculate bedtime
        targetMins = totalMins - (cycles * cycleMins) - fallAsleepMins
      } else {
        // Given bedtime, calculate wake-up time
        targetMins = totalMins + (cycles * cycleMins) + fallAsleepMins
      }
      targetMins = ((targetMins % 1440) + 1440) % 1440
      const tH = Math.floor(targetMins / 60)
      const tM = targetMins % 60
      const label = `${String(tH).padStart(2, '0')}:${String(tM).padStart(2, '0')}`
      const hoursLabel = (cycles * 1.5).toFixed(1)
      times.push(`${label} (${hoursLabel}${isRTL ? ' ساعة' : 'h'})`)
    }
    setResults(times)
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex gap-2">
        {(['wakeup', 'bedtime'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
            style={{ background: mode === m ? 'rgba(14,107,69,0.2)' : 'rgba(24,35,28,0.05)', border: `1px solid ${mode === m ? 'rgba(14,107,69,0.4)' : 'rgba(24,35,28,0.1)'}`, color: mode === m ? '#0E6B45' : '#4F5D55' }}>
            {m === 'wakeup' ? (isRTL ? 'أريد الاستيقاظ في' : 'I want to wake up at') : (isRTL ? 'سأنام في' : 'I will sleep at')}
          </button>
        ))}
      </div>
      <div>
        <label className="block text-sm text-mute mb-1">{isRTL ? 'الوقت' : 'Time'}</label>
        <input type="time" value={time} onChange={e => setTime(e.target.value)}
          className="w-full bg-ink/5 border border-line rounded-xl px-4 py-2.5 text-ink outline-none focus:border-brand" />
      </div>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب أوقات النوم' : 'Calculate Sleep Times'}
      </button>
      {results.length > 0 && (
        <div className="space-y-2">
          <div className="text-sm text-mute mb-3">{mode === 'wakeup' ? (isRTL ? 'أوقات النوم المثالية:' : 'Ideal bedtimes:') : (isRTL ? 'أوقات الاستيقاظ المثالية:' : 'Ideal wake-up times:')}</div>
          {results.map((r, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: i === 0 ? 'rgba(14,107,69,0.12)' : 'rgba(24,35,28,0.04)', border: `1px solid ${i === 0 ? 'rgba(14,107,69,0.3)' : 'rgba(24,35,28,0.08)'}` }}>
              {i === 0 && <span className="text-xs bg-brand/10 text-brand px-2 py-0.5 rounded-full">{isRTL ? 'مثالي' : 'Best'}</span>}
              <span className="font-bold text-ink">{r}</span>
            </div>
          ))}
          <p className="text-xs text-mute pt-1">{isRTL ? '* تستغرق دورة النوم 90 دقيقة، و15 دقيقة للنوم' : '* Sleep cycle = 90 min, 15 min to fall asleep'}</p>
        </div>
      )}
    </div>
  )
}
