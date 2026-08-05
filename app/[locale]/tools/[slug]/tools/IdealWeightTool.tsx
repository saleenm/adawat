'use client'
import { useState } from 'react'

export default function IdealWeightTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [height, setHeight] = useState('')
  const [gender, setGender] = useState<'male' | 'female'>('male')
  const [result, setResult] = useState<{ hamwi: number; devine: number; bmi: number } | null>(null)

  const calculate = () => {
    const h = parseFloat(height)
    if (!h || h < 100 || h > 250) return
    const hIn = h / 2.54
    const over60 = Math.max(0, hIn - 60)
    const hamwi = gender === 'male' ? 48 + 2.7 * over60 : 45.5 + 2.2 * over60
    const devine = gender === 'male' ? 50 + 2.3 * over60 : 45.5 + 2.3 * over60
    const bmiIdeal = 22
    const bmi = bmiIdeal * (h / 100) * (h / 100)
    setResult({ hamwi: Math.max(hamwi, 40), devine: Math.max(devine, 40), bmi })
  }

  return (
    <div className="space-y-5" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-1">{isRTL ? 'الطول (سم)' : 'Height (cm)'}</label>
          <input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="170"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-cyan-500/50" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">{isRTL ? 'الجنس' : 'Gender'}</label>
          <div className="flex gap-2">
            {(['male', 'female'] as const).map(g => (
              <button key={g} onClick={() => setGender(g)}
                className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
                style={{ background: gender === g ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${gender === g ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.1)'}`, color: gender === g ? '#06b6d4' : '#94a3b8' }}>
                {g === 'male' ? (isRTL ? 'ذكر' : 'Male') : (isRTL ? 'أنثى' : 'Female')}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button onClick={calculate} className="btn-primary w-full py-3 rounded-xl font-bold">
        {isRTL ? 'احسب الوزن المثالي' : 'Calculate Ideal Weight'}
      </button>
      {result && (
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: isRTL ? 'Hamwi' : 'Hamwi', value: result.hamwi },
            { label: isRTL ? 'Devine' : 'Devine', value: result.devine },
            { label: isRTL ? 'BMI 22' : 'BMI 22', value: result.bmi },
          ].map(item => (
            <div key={item.label} className="rounded-xl p-4 text-center" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
              <div className="text-xs text-gray-400 mb-1">{item.label}</div>
              <div className="text-2xl font-black text-cyan-400">{item.value.toFixed(1)}</div>
              <div className="text-xs text-gray-500">{isRTL ? 'كغ' : 'kg'}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
