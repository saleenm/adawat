'use client'
import { useState } from 'react'

export default function HeartRateZonesTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [age, setAge] = useState('')
  const [restHR, setRestHR] = useState('')
  const [zones, setZones] = useState<{ name: string; range: string; purpose: string }[]>([])

  const calculate = () => {
    const a = parseFloat(age)
    const rhr = parseFloat(restHR) || 60
    if (!a || a < 10 || a > 100) return

    const maxHR = 220 - a
    const hrr = maxHR - rhr // Heart Rate Reserve

    const z = [
      { pct: [0.5, 0.6], nameAr: 'منطقة الدفء', nameEn: 'Warm Up', purposeAr: 'إحماء واسترخاء', purposeEn: 'Warm up & recovery' },
      { pct: [0.6, 0.7], nameAr: 'حرق الدهون', nameEn: 'Fat Burn', purposeAr: 'حرق الدهون الأمثل', purposeEn: 'Optimal fat burning' },
      { pct: [0.7, 0.8], nameAr: 'الهوائية', nameEn: 'Aerobic', purposeAr: 'تحسين اللياقة القلبية', purposeEn: 'Improve cardio fitness' },
      { pct: [0.8, 0.9], nameAr: 'اللاهوائية', nameEn: 'Anaerobic', purposeAr: 'زيادة القدرة والسرعة', purposeEn: 'Speed & power' },
      { pct: [0.9, 1.0], nameAr: 'الحد الأقصى', nameEn: 'Maximum', purposeAr: 'تدريب مكثف قصير', purposeEn: 'Short intense bursts' },
    ]

    setZones(z.map(zone => ({
      name: isRTL ? zone.nameAr : zone.nameEn,
      range: `${Math.round(rhr + zone.pct[0] * hrr)}–${Math.round(rhr + zone.pct[1] * hrr)}`,
      purpose: isRTL ? zone.purposeAr : zone.purposeEn,
    })))
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'العمر' : 'Age'}</label>
          <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="30"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'نبضات القلب أثناء الراحة' : 'Resting Heart Rate'}</label>
          <input type="number" value={restHR} onChange={e => setRestHR(e.target.value)} placeholder="60"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
      </div>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب المناطق' : 'Calculate Zones'}
      </button>
      {zones.length > 0 && (
        <div className="space-y-2">
          {zones.map((z, i) => (
            <div key={i} className="flex items-center justify-between px-4 py-3 rounded-xl" style={{ background: `rgba(6,182,212,${0.04 + i * 0.04})`, border: '1px solid rgba(6,182,212,0.15)' }}>
              <div>
                <div className="font-bold text-white text-sm">{z.name}</div>
                <div className="text-xs text-gray-400">{z.purpose}</div>
              </div>
              <div className="text-cyan-400 font-black">{z.range} <span className="text-xs font-normal">{isRTL ? 'نبضة/د' : 'bpm'}</span></div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
