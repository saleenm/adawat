'use client'
import { useState } from 'react'

export default function CaloriesTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [gender, setGender] = useState<'male' | 'female'>('male')
  const [age, setAge] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [activity, setActivity] = useState('1.55')
  const [result, setResult] = useState<{ bmr: number; tdee: number } | null>(null)

  const activityLevels = [
    { val: '1.2', label: isRTL ? 'خامل جداً (لا تمرين)' : 'Sedentary (no exercise)' },
    { val: '1.375', label: isRTL ? 'نشاط خفيف (1-3 أيام/أسبوع)' : 'Light (1-3 days/week)' },
    { val: '1.55', label: isRTL ? 'نشاط متوسط (3-5 أيام/أسبوع)' : 'Moderate (3-5 days/week)' },
    { val: '1.725', label: isRTL ? 'نشاط مرتفع (6-7 أيام/أسبوع)' : 'Active (6-7 days/week)' },
    { val: '1.9', label: isRTL ? 'نشاط مكثف جداً' : 'Very active (athlete)' },
  ]

  const calculate = () => {
    const w = parseFloat(weight) || 0
    const h = parseFloat(height) || 0
    const a = parseFloat(age) || 0
    // Mifflin-St Jeor
    const bmr = gender === 'male'
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161
    const tdee = bmr * parseFloat(activity)
    setResult({ bmr, tdee })
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'الجنس' : 'Gender'}</label>
          <div className="flex gap-2">
            {[
              { val: 'male' as const, label: isRTL ? 'ذكر' : 'Male' },
              { val: 'female' as const, label: isRTL ? 'أنثى' : 'Female' },
            ].map(g => (
              <button
                key={g.val}
                onClick={() => setGender(g.val)}
                className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: gender === g.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
                  border: gender === g.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
                  color: gender === g.val ? 'white' : '#9ca3af',
                }}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="tool-label">{isRTL ? 'العمر' : 'Age'}</label>
            <input className="tool-input" type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="25" />
          </div>
          <div>
            <label className="tool-label">{isRTL ? 'الوزن (كجم)' : 'Weight (kg)'}</label>
            <input className="tool-input" type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="70" />
          </div>
          <div>
            <label className="tool-label">{isRTL ? 'الطول (سم)' : 'Height (cm)'}</label>
            <input className="tool-input" type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="170" />
          </div>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'مستوى النشاط' : 'Activity level'}</label>
          <select className="tool-select" value={activity} onChange={e => setActivity(e.target.value)}>
            {activityLevels.map(l => <option key={l.val} value={l.val}>{l.label}</option>)}
          </select>
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب السعرات' : 'Calculate Calories'}</button>
      {result && (
        <div className="result-box space-y-4">
          <div className="text-center p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.08)' }}>
            <div className="text-gray-400 text-xs mb-1">{isRTL ? 'معدل الأيض الأساسي (BMR)' : 'Basal Metabolic Rate (BMR)'}</div>
            <div className="text-2xl font-black text-white">{Math.round(result.bmr)} {isRTL ? 'سعرة/يوم' : 'kcal/day'}</div>
          </div>
          <div className="text-center p-3 rounded-xl" style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)' }}>
            <div className="text-gray-400 text-xs mb-1">{isRTL ? 'إجمالي استهلاك الطاقة اليومي (TDEE)' : 'Total Daily Energy Expenditure (TDEE)'}</div>
            <div className="text-3xl font-black text-cyan-400">{Math.round(result.tdee)} {isRTL ? 'سعرة/يوم' : 'kcal/day'}</div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2 rounded-xl" style={{ background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)' }}>
              <div className="text-red-400 font-bold">{Math.round(result.tdee - 500)}</div>
              <div className="text-gray-500">{isRTL ? 'إنقاص الوزن' : 'Weight loss'}</div>
            </div>
            <div className="p-2 rounded-xl" style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)' }}>
              <div className="text-cyan-400 font-bold">{Math.round(result.tdee)}</div>
              <div className="text-gray-500">{isRTL ? 'الحفاظ' : 'Maintain'}</div>
            </div>
            <div className="p-2 rounded-xl" style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)' }}>
              <div className="text-green-400 font-bold">{Math.round(result.tdee + 500)}</div>
              <div className="text-gray-500">{isRTL ? 'زيادة الوزن' : 'Weight gain'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
