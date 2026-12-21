'use client'
import { useState } from 'react'

// Umm al-Qura calendar (the official Saudi calendar), as built into the browser
const UMALQURA = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'UTC' })
type Ymd = { year: number; month: number; day: number }

function toHijri(utc: number): Ymd {
  const part = (type: string) => parseInt(UMALQURA.formatToParts(utc).find(p => p.type === type)?.value ?? '')
  return { year: part('year'), month: part('month'), day: part('day') }
}

function gregorianToHijri(year: number, month: number, day: number): Ymd {
  return toHijri(Date.UTC(year, month - 1, day))
}

/** Null when the Hijri date does not exist (for example the 30th of a 29-day month). */
function hijriToGregorian(year: number, month: number, day: number): Ymd | null {
  const DAY = 86400000
  const guess = Date.UTC(622, 6, 19) + Math.round((year - 1) * 354.36707 + (month - 1) * 29.530589 + day - 1) * DAY
  for (let i = -5; i <= 5; i++) {
    const h = toHijri(guess + i * DAY)
    if (h.year === year && h.month === month && h.day === day) {
      const d = new Date(guess + i * DAY)
      return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }
    }
  }
  return null
}

const HIJRI_MONTHS_AR = ['محرم','صفر','ربيع الأول','ربيع الثاني','جمادى الأولى','جمادى الثانية','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة']
const HIJRI_MONTHS_EN = ['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Awwal','Jumada al-Thani','Rajab','Sha\'ban','Ramadan','Shawwal','Dhul Qi\'dah','Dhul Hijjah']

export default function HijriTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [mode, setMode] = useState<'toHijri' | 'toGregorian'>('toHijri')
  const [date, setDate] = useState('')
  const [hijriYear, setHijriYear] = useState('')
  const [hijriMonth, setHijriMonth] = useState('1')
  const [hijriDay, setHijriDay] = useState('')
  const [result, setResult] = useState<string | null>(null)

  const convert = () => {
    if (mode === 'toHijri') {
      if (!date) return
      const [y, m, d] = date.split('-').map(Number)
      const h = gregorianToHijri(y, m, d)
      const monthName = isRTL ? HIJRI_MONTHS_AR[h.month - 1] : HIJRI_MONTHS_EN[h.month - 1]
      setResult(`${h.day} ${monthName} ${h.year} ${isRTL ? 'هـ' : 'AH'}`)
    } else {
      const y = parseInt(hijriYear)
      const m = parseInt(hijriMonth)
      const d = parseInt(hijriDay)
      if (!y || !d) return
      const g = hijriToGregorian(y, m, d)
      if (!g) { setResult(isRTL ? 'هذا اليوم غير موجود في هذا الشهر' : 'That day does not exist in this month'); return }
      setResult(new Date(Date.UTC(g.year, g.month - 1, g.day)).toLocaleDateString(isRTL ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }))
    }
  }

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {[
          { val: 'toHijri' as const, label: isRTL ? 'ميلادي ← هجري' : 'Gregorian → Hijri' },
          { val: 'toGregorian' as const, label: isRTL ? 'هجري ← ميلادي' : 'Hijri → Gregorian' },
        ].map(m => (
          <button
            key={m.val}
            onClick={() => { setMode(m.val); setResult(null) }}
            className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
            style={{
              background: mode === m.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
              border: mode === m.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
              color: mode === m.val ? 'white' : '#9ca3af',
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'toHijri' ? (
        <div className="mb-5">
          <label className="tool-label">{isRTL ? 'التاريخ الميلادي' : 'Gregorian date'}</label>
          <input className="tool-input" type="date" value={date} onChange={e => setDate(e.target.value)} style={{ colorScheme: 'dark' }} />
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div>
            <label className="tool-label">{isRTL ? 'السنة' : 'Year'}</label>
            <input className="tool-input" type="number" value={hijriYear} onChange={e => setHijriYear(e.target.value)} placeholder="1448" />
          </div>
          <div>
            <label className="tool-label">{isRTL ? 'الشهر' : 'Month'}</label>
            <select className="tool-select" value={hijriMonth} onChange={e => setHijriMonth(e.target.value)}>
              {HIJRI_MONTHS_AR.map((m, i) => (
                <option key={i} value={i + 1}>{isRTL ? m : HIJRI_MONTHS_EN[i]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="tool-label">{isRTL ? 'اليوم' : 'Day'}</label>
            <input className="tool-input" type="number" value={hijriDay} onChange={e => setHijriDay(e.target.value)} placeholder="15" min="1" max="30" />
          </div>
        </div>
      )}

      <button className="btn-primary w-full mb-5" onClick={convert}>{isRTL ? 'حوّل التاريخ' : 'Convert Date'}</button>
      {result && (
        <div className="result-box text-center">
          <div className="text-gray-400 text-sm mb-2">
            {mode === 'toHijri' ? (isRTL ? 'التاريخ الهجري' : 'Hijri date') : (isRTL ? 'التاريخ الميلادي' : 'Gregorian date')}
          </div>
          <div className="text-2xl font-black text-cyan-400">{result}</div>
        </div>
      )}
    </div>
  )
}
