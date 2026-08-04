'use client'
import { useState } from 'react'

export default function DateDiffTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [date1, setDate1] = useState('')
  const [date2, setDate2] = useState(new Date().toISOString().split('T')[0])
  const [result, setResult] = useState<{ years: number; months: number; days: number; totalDays: number; hours: number } | null>(null)

  const calculate = () => {
    if (!date1 || !date2) return
    const d1 = new Date(date1)
    const d2 = new Date(date2)
    const [start, end] = d1 < d2 ? [d1, d2] : [d2, d1]

    const totalMs = end.getTime() - start.getTime()
    const totalDays = Math.floor(totalMs / (1000 * 60 * 60 * 24))
    const hours = Math.floor(totalMs / (1000 * 60 * 60))

    let years = end.getFullYear() - start.getFullYear()
    let months = end.getMonth() - start.getMonth()
    let days = end.getDate() - start.getDate()

    if (days < 0) { months--; days += new Date(end.getFullYear(), end.getMonth(), 0).getDate() }
    if (months < 0) { years--; months += 12 }

    setResult({ years, months, days, totalDays, hours })
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'التاريخ الأول' : 'First date'}</label>
          <input className="tool-input" type="date" value={date1} onChange={e => setDate1(e.target.value)} style={{ colorScheme: 'dark' }} />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'التاريخ الثاني' : 'Second date'}</label>
          <input className="tool-input" type="date" value={date2} onChange={e => setDate2(e.target.value)} style={{ colorScheme: 'dark' }} />
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب الفرق' : 'Calculate Difference'}</button>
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
            <div className="flex justify-between">
              <span className="text-gray-400">{isRTL ? 'إجمالي الساعات' : 'Total hours'}</span>
              <span className="text-white font-bold">{result.hours.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
