'use client'
import { useState } from 'react'

export default function MacrosTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [gender, setGender] = useState<'male'|'female'>('male')
  const [age, setAge] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [activity, setActivity] = useState('moderate')
  const [goal, setGoal] = useState('maintain')
  const [result, setResult] = useState<{ tdee: number; protein: number; carbs: number; fat: number; calories: number } | null>(null)

  const activityMap: Record<string, number> = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very: 1.9 }
  const goalMap: Record<string, { cal: number; label: { ar: string; en: string } }> = {
    cut:      { cal: -500, label: { ar: 'خسارة الوزن', en: 'Weight Loss' } },
    maintain: { cal: 0,    label: { ar: 'الحفاظ على الوزن', en: 'Maintain Weight' } },
    bulk:     { cal: 300,  label: { ar: 'زيادة الكتلة', en: 'Muscle Gain' } },
  }

  const calculate = () => {
    const w = parseFloat(weight), h = parseFloat(height), a = parseFloat(age)
    if (!w || !h || !a) return
    const bmr = gender === 'male'
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161
    const tdee = bmr * activityMap[activity]
    const calories = tdee + goalMap[goal].cal
    const protein = w * 2.0
    const fat = calories * 0.25 / 9
    const carbs = (calories - protein * 4 - fat * 9) / 4
    setResult({ tdee: Math.round(tdee), protein: Math.round(protein), carbs: Math.round(carbs), fat: Math.round(fat), calories: Math.round(calories) })
  }

  const activities = [
    { val: 'sedentary', ar: 'مستقر (بدون رياضة)', en: 'Sedentary' },
    { val: 'light',     ar: 'خفيف (1-3 أيام)', en: 'Lightly Active' },
    { val: 'moderate',  ar: 'معتدل (3-5 أيام)', en: 'Moderately Active' },
    { val: 'active',    ar: 'نشط (6-7 أيام)', en: 'Very Active' },
    { val: 'very',      ar: 'مكثف (رياضي)', en: 'Athlete' },
  ]

  return (
    <div className="space-y-5">
      <div className="flex gap-3">
        {(['male','female'] as const).map(g => (
          <button key={g} onClick={() => setGender(g)}
            className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all"
            style={{ background: gender === g ? 'linear-gradient(135deg,#06b6d4,#3b82f6)' : 'rgba(255,255,255,0.04)', color: gender === g ? '#fff' : '#6b7280', border: `1px solid ${gender === g ? 'transparent' : 'rgba(255,255,255,0.08)'}` }}>
            {g === 'male' ? (isAr ? '👨 ذكر' : '👨 Male') : (isAr ? '👩 أنثى' : '👩 Female')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: isAr ? 'العمر (سنة)' : 'Age', val: age, set: setAge, ph: '25' },
          { label: isAr ? 'الوزن (كغ)' : 'Weight (kg)', val: weight, set: setWeight, ph: '75' },
          { label: isAr ? 'الطول (سم)' : 'Height (cm)', val: height, set: setHeight, ph: '175' },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-xs text-gray-400 mb-1.5">{label}</label>
            <input className="tool-input" type="number" value={val} onChange={e => set(e.target.value)} placeholder={ph} />
          </div>
        ))}
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'مستوى النشاط' : 'Activity Level'}</label>
        <select className="tool-input" value={activity} onChange={e => setActivity(e.target.value)}>
          {activities.map(a => <option key={a.val} value={a.val}>{isAr ? a.ar : a.en}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'هدفك' : 'Your Goal'}</label>
        <div className="flex gap-2">
          {Object.entries(goalMap).map(([k, v]) => (
            <button key={k} onClick={() => setGoal(k)}
              className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
              style={{ background: goal === k ? 'linear-gradient(135deg,#06b6d4,#3b82f6)' : 'rgba(255,255,255,0.04)', color: goal === k ? '#fff' : '#6b7280', border: `1px solid ${goal === k ? 'transparent' : 'rgba(255,255,255,0.08)'}` }}>
              {isAr ? v.label.ar : v.label.en}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-primary w-full" onClick={calculate}>{isAr ? 'احسب ماكروزي' : 'Calculate My Macros'}</button>

      {result && (
        <div className="result-box">
          <div className="text-center mb-4">
            <p className="text-xs text-gray-500 mb-1">{isAr ? 'السعرات اليومية' : 'Daily Calories'}</p>
            <p className="text-4xl font-black text-cyan-400">{result.calories.toLocaleString()}</p>
            <p className="text-xs text-gray-500">{isAr ? 'سعرة حرارية' : 'kcal'}</p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: isAr ? 'بروتين' : 'Protein', val: result.protein, unit: 'g', color: '#f97316' },
              { label: isAr ? 'كربوهيدرات' : 'Carbs',   val: result.carbs,   unit: 'g', color: '#3b82f6' },
              { label: isAr ? 'دهون' : 'Fat',       val: result.fat,     unit: 'g', color: '#eab308' },
            ].map(({ label, val, unit, color }) => (
              <div key={label} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="text-xs text-gray-500 mb-1">{label}</p>
                <p className="text-xl font-black" style={{ color }}>{val}{unit}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
