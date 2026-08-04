'use client'
import { useState } from 'react'

export default function WaterTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [weight, setWeight] = useState('')
  const [activity, setActivity] = useState('moderate')
  const [climate, setClimate] = useState('normal')
  const [result, setResult] = useState<{ liters: number; glasses: number } | null>(null)

  const calculate = () => {
    const w = parseFloat(weight) || 0
    let ml = w * 35
    if (activity === 'active') ml += 500
    if (activity === 'very_active') ml += 1000
    if (climate === 'hot') ml += 500
    setResult({ liters: ml / 1000, glasses: Math.ceil(ml / 250) })
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'وزنك (كجم)' : 'Your weight (kg)'}</label>
          <input className="tool-input" type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="70" />
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'مستوى النشاط البدني' : 'Physical activity level'}</label>
          <select className="tool-select" value={activity} onChange={e => setActivity(e.target.value)}>
            <option value="sedentary">{isRTL ? 'قليل النشاط' : 'Sedentary'}</option>
            <option value="moderate">{isRTL ? 'نشاط متوسط' : 'Moderately active'}</option>
            <option value="active">{isRTL ? 'نشيط' : 'Active'}</option>
            <option value="very_active">{isRTL ? 'نشط جداً / رياضي' : 'Very active / athlete'}</option>
          </select>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'المناخ' : 'Climate'}</label>
          <div className="flex gap-2">
            {[
              { val: 'normal', label: isRTL ? 'معتدل' : 'Moderate' },
              { val: 'hot', label: isRTL ? 'حار' : 'Hot' },
            ].map(c => (
              <button
                key={c.val}
                onClick={() => setClimate(c.val)}
                className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: climate === c.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
                  border: climate === c.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
                  color: climate === c.val ? 'white' : '#9ca3af',
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={calculate}>{isRTL ? 'احسب' : 'Calculate'}</button>
      {result && (
        <div className="result-box text-center">
          <div className="text-6xl mb-2">💧</div>
          <div className="text-gray-400 text-sm mb-2">{isRTL ? 'احتياجك اليومي من الماء' : 'Your daily water intake'}</div>
          <div className="text-4xl font-black text-cyan-400 mb-1">{result.liters.toFixed(1)} {isRTL ? 'لتر' : 'L'}</div>
          <div className="text-gray-400 text-sm">= {result.glasses} {isRTL ? 'كوب (250 مل)' : 'glasses (250ml)'}</div>
        </div>
      )}
    </div>
  )
}
