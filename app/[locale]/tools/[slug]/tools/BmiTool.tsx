'use client'
import { useState } from 'react'

export default function BmiTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [result, setResult] = useState<{ bmi: number; category: string; color: string } | null>(null)

  const calculate = () => {
    const h = parseFloat(height) / 100
    const w = parseFloat(weight)
    if (!h || !w) return
    const bmi = w / (h * h)
    let category: string
    let color: string
    if (bmi < 18.5) { category = isRTL ? 'نقص في الوزن' : 'Underweight'; color = '#60a5fa' }
    else if (bmi < 25) { category = isRTL ? 'وزن طبيعي ✓' : 'Normal weight ✓'; color = '#34d399' }
    else if (bmi < 30) { category = isRTL ? 'زيادة في الوزن' : 'Overweight'; color = '#fbbf24' }
    else { category = isRTL ? 'سمنة' : 'Obese'; color = '#f87171' }
    setResult({ bmi, category, color })
  }

  const getBmiPercentage = (bmi: number) => Math.min(Math.max(((bmi - 10) / 30) * 100, 0), 100)

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'الطول (سم)' : 'Height (cm)'}</label>
          <input className="tool-input" type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="170" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'الوزن (كجم)' : 'Weight (kg)'}</label>
          <input className="tool-input" type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="70" />
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب المؤشر' : 'Calculate BMI'}</button>
      {result && (
        <div className="result-box">
          <div className="text-center mb-4">
            <div className="text-gray-400 text-sm mb-1">{isRTL ? 'مؤشر كتلة الجسم' : 'BMI'}</div>
            <div className="text-5xl font-black mb-2" style={{ color: result.color }}>{result.bmi.toFixed(1)}</div>
            <div className="text-lg font-bold" style={{ color: result.color }}>{result.category}</div>
          </div>
          {/* BMI bar */}
          <div className="mt-4 relative">
            <div className="h-3 rounded-full overflow-hidden" style={{ background: 'linear-gradient(to right, #60a5fa, #34d399, #fbbf24, #f87171)' }}>
              <div
                className="absolute top-0 w-3 h-3 rounded-full bg-white shadow-lg transform -translate-x-1/2"
                style={{ left: `${getBmiPercentage(result.bmi)}%`, boxShadow: '0 0 8px rgba(255,255,255,0.8)' }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-gray-500 mt-1">
              <span>{isRTL ? 'نقص' : 'Under'} &lt;18.5</span>
              <span>{isRTL ? 'طبيعي' : 'Normal'} 18.5-25</span>
              <span>{isRTL ? 'زيادة' : 'Over'} 25-30</span>
              <span>{isRTL ? 'سمنة' : 'Obese'} &gt;30</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
