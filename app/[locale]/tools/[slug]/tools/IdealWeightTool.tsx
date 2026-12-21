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
          <label className="block text-sm text-mute mb-1">{isRTL ? 'الطول (سم)' : 'Height (cm)'}</label>
          <input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="170"
            className="w-full bg-ink/5 border border-line rounded-xl px-4 py-2.5 text-ink outline-none focus:border-brand" />
        </div>
        <div>
          <label className="block text-sm text-mute mb-2">{isRTL ? 'الجنس' : 'Gender'}</label>
          <div className="flex gap-2">
            {(['male', 'female'] as const).map(g => (
              <button key={g} onClick={() => setGender(g)}
                className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
                style={{ background: gender === g ? 'rgba(14,107,69,0.2)' : 'rgba(24,35,28,0.05)', border: `1px solid ${gender === g ? 'rgba(14,107,69,0.4)' : 'rgba(24,35,28,0.1)'}`, color: gender === g ? '#0E6B45' : '#4F5D55' }}>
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
            <div key={item.label} className="rounded-xl p-4 text-center" style={{ background: 'rgba(14,107,69,0.08)', border: '1px solid rgba(14,107,69,0.2)' }}>
              <div className="text-xs text-mute mb-1">{item.label}</div>
              <div className="text-2xl font-black text-brand">{item.value.toFixed(1)}</div>
              <div className="text-xs text-mute">{isRTL ? 'كغ' : 'kg'}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
