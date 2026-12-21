'use client'
import { useState } from 'react'

export default function AgeTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [birthDate, setBirthDate] = useState('')
  const [result, setResult] = useState<{ years: number; months: number; days: number; hours: number; minutes: number; totalDays: number } | null>(null)

  const calculate = () => {
    if (!birthDate) return
    const birth = new Date(`${birthDate}T00:00`)
    const now = new Date()
    const diffMs = now.getTime() - birth.getTime()
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const hours = Math.floor(diffMs / (1000 * 60 * 60))
    const minutes = Math.floor(diffMs / (1000 * 60))

    let years = now.getFullYear() - birth.getFullYear()
    let months = now.getMonth() - birth.getMonth()
    let days = now.getDate() - birth.getDate()

    if (days < 0) {
      months--
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate()
    }
    if (months < 0) { years--; months += 12 }

    setResult({ years, months, days, hours, minutes, totalDays })
  }

  return (
    <div>
      <div className="mb-5">
        <label className="tool-label">{isRTL ? 'تاريخ الميلاد' : 'Date of birth'}</label>
        <input
          className="tool-input"
          type="date"
          value={birthDate}
          onChange={e => setBirthDate(e.target.value)}
          max={new Date().toISOString().split('T')[0]}
          style={{ colorScheme: 'dark' }}
        />
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب العمر' : 'Calculate Age'}</button>
      {result && (
        <div className="result-box">
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { val: result.years, label: isRTL ? 'سنة' : 'Years' },
              { val: result.months, label: isRTL ? 'شهر' : 'Months' },
              { val: result.days, label: isRTL ? 'يوم' : 'Days' },
            ].map(({ val, label }) => (
              <div key={label} className="text-center p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.08)' }}>
                <div className="text-2xl font-black text-cyan-400">{val}</div>
                <div className="text-gray-400 text-xs">{label}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between border-b border-cyan-900/20 pb-2">
              <span className="text-gray-400">{isRTL ? 'إجمالي الأيام' : 'Total days'}</span>
              <span className="text-white font-bold">{result.totalDays.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-b border-cyan-900/20 pb-2">
              <span className="text-gray-400">{isRTL ? 'إجمالي الساعات' : 'Total hours'}</span>
              <span className="text-white font-bold">{result.hours.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">{isRTL ? 'إجمالي الدقائق' : 'Total minutes'}</span>
              <span className="text-white font-bold">{result.minutes.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
