'use client'
import { useState } from 'react'

// Hijri conversion using the Umalqura algorithm approximation
function gregorianToHijri(gYear: number, gMonth: number, gDay: number): { year: number; month: number; day: number } {
  // Julian Day Number
  const jd = Math.floor((1461 * (gYear + 4800 + Math.floor((gMonth - 14) / 12))) / 4) +
    Math.floor((367 * (gMonth - 2 - 12 * Math.floor((gMonth - 14) / 12))) / 12) -
    Math.floor((3 * Math.floor((gYear + 4900 + Math.floor((gMonth - 14) / 12)) / 100)) / 4) +
    gDay - 32075

  const l = jd - 1948440 + 10632
  const n = Math.floor((l - 1) / 10631)
  const l2 = l - 10631 * n + 354
  const j = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
    Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238)
  const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29
  const month = Math.floor((24 * l3) / 709)
  const day = l3 - Math.floor((709 * month) / 24)
  const year = 30 * n + j - 30
  return { year, month, day }
}

function hijriToGregorian(hYear: number, hMonth: number, hDay: number): { year: number; month: number; day: number } {
  const jd = Math.floor((11 * hYear + 3) / 30) +
    Math.floor(354 * hYear) +
    Math.floor(30 * hMonth) -
    Math.floor((hMonth - 1) / 2) +
    hDay + 1948440 - 385

  const l = jd + 68569
  const n = Math.floor((4 * l) / 146097)
  const l2 = l - Math.floor((146097 * n + 3) / 4)
  const i = Math.floor((4000 * (l2 + 1)) / 1461001)
  const l3 = l2 - Math.floor((1461 * i) / 4) + 31
  const j = Math.floor((80 * l3) / 2447)
  const day = l3 - Math.floor((2447 * j) / 80)
  const l4 = Math.floor(j / 11)
  const month = j + 2 - 12 * l4
  const year = 100 * (n - 49) + i + l4
  return { year, month, day }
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
      const d = new Date(date)
      const h = gregorianToHijri(d.getFullYear(), d.getMonth() + 1, d.getDate())
      const monthName = isRTL ? HIJRI_MONTHS_AR[h.month - 1] : HIJRI_MONTHS_EN[h.month - 1]
      setResult(`${h.day} ${monthName} ${h.year} هـ`)
    } else {
      const y = parseInt(hijriYear)
      const m = parseInt(hijriMonth)
      const d = parseInt(hijriDay)
      if (!y || !d) return
      const g = hijriToGregorian(y, m, d)
      setResult(`${g.day}/${g.month}/${g.year}`)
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
            <input className="tool-input" type="number" value={hijriYear} onChange={e => setHijriYear(e.target.value)} placeholder="1446" />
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
