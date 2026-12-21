'use client'
import { useState } from 'react'

export default function DueDateTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [lmp, setLmp] = useState('')
  const [result, setResult] = useState<{ dueDate: string; week: number; days: number; trimester: number; daysLeft: number } | null>(null)

  const calculate = () => {
    if (!lmp) return
    const lmpDate = new Date(`${lmp}T00:00`)
    const due = new Date(lmpDate)
    due.setDate(due.getDate() + 280) // Naegele's rule

    const today = new Date()
    const diffMs = today.getTime() - lmpDate.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const week = Math.floor(diffDays / 7)
    const days = diffDays % 7
    const trimester = week < 14 ? 1 : week < 28 ? 2 : 3
    const daysLeft = Math.max(0, Math.floor((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)))

    setResult({
      dueDate: due.toLocaleDateString(isAr ? 'ar-SA-u-ca-gregory' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      week: Math.max(0, week),
      days: Math.max(0, days),
      trimester,
      daysLeft,
    })
  }

  const trimesterLabels = isAr
    ? ['الأول (1-13 أسبوع)', 'الثاني (14-27 أسبوع)', 'الثالث (28+ أسبوع)']
    : ['First (1-13 weeks)', 'Second (14-27 weeks)', 'Third (28+ weeks)']

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'تاريخ أول يوم من آخر دورة شهرية' : 'First Day of Last Menstrual Period (LMP)'}</label>
        <input className="tool-input" type="date" value={lmp} onChange={e => setLmp(e.target.value)}
          max={new Date().toISOString().split('T')[0]} />
      </div>

      <button className="btn-primary w-full" onClick={calculate}>
        {isAr ? '🤰 احسبي موعد الولادة' : '🤰 Calculate Due Date'}
      </button>

      {result && (
        <div className="result-box space-y-4">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-1">{isAr ? 'موعد الولادة المتوقع' : 'Expected Due Date'}</p>
            <p className="text-2xl font-black text-cyan-400">{result.dueDate}</p>
            <p className="text-sm text-gray-400 mt-1">{isAr ? `بعد ${result.daysLeft} يوم` : `In ${result.daysLeft} days`}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-xs text-gray-500 mb-1">{isAr ? 'أسبوع الحمل' : 'Pregnancy Week'}</p>
              <p className="text-2xl font-black text-white">{result.week}</p>
              <p className="text-xs text-gray-500">{isAr ? `+ ${result.days} أيام` : `+ ${result.days} days`}</p>
            </div>
            <div className="text-center p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-xs text-gray-500 mb-1">{isAr ? 'الثلث' : 'Trimester'}</p>
              <p className="text-2xl font-black text-white">{result.trimester}</p>
              <p className="text-xs text-gray-500">{trimesterLabels[result.trimester - 1]}</p>
            </div>
          </div>
          <p className="text-xs text-gray-600 text-center">{isAr ? '⚠️ هذه أداة تقديرية. استشيري طبيبك دائماً' : '⚠️ Estimation only. Always consult your doctor.'}</p>
        </div>
      )}
    </div>
  )
}
