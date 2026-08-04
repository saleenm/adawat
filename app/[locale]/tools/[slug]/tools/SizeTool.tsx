'use client'
import { useState } from 'react'

const SHOE_SIZES = [
  { us: 6, uk: 5.5, eu: 39, cm: 24 },
  { us: 6.5, uk: 6, eu: 39.5, cm: 24.5 },
  { us: 7, uk: 6.5, eu: 40, cm: 25 },
  { us: 7.5, uk: 7, eu: 40.5, cm: 25.5 },
  { us: 8, uk: 7.5, eu: 41, cm: 26 },
  { us: 8.5, uk: 8, eu: 42, cm: 26.5 },
  { us: 9, uk: 8.5, eu: 42.5, cm: 27 },
  { us: 9.5, uk: 9, eu: 43, cm: 27.5 },
  { us: 10, uk: 9.5, eu: 44, cm: 28 },
  { us: 10.5, uk: 10, eu: 44.5, cm: 28.5 },
  { us: 11, uk: 10.5, eu: 45, cm: 29 },
  { us: 12, uk: 11.5, eu: 46, cm: 30 },
]

const CLOTHING_SIZES = [
  { label: 'XS', us: 'XS', uk: 'XS', eu: '32-34', chest: '81-86' },
  { label: 'S', us: 'S', uk: 'S', eu: '36-38', chest: '86-91' },
  { label: 'M', us: 'M', uk: 'M', eu: '40-42', chest: '91-97' },
  { label: 'L', us: 'L', uk: 'L', eu: '44-46', chest: '97-102' },
  { label: 'XL', us: 'XL', uk: 'XL', eu: '48-50', chest: '102-107' },
  { label: 'XXL', us: 'XXL', uk: 'XXL', eu: '52-54', chest: '107-112' },
]

export default function SizeTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [tab, setTab] = useState<'shoe' | 'clothing'>('shoe')

  return (
    <div>
      <div className="flex gap-2 mb-5">
        {[
          { val: 'shoe' as const, label: isRTL ? '👟 أحذية' : '👟 Shoes' },
          { val: 'clothing' as const, label: isRTL ? '👕 ملابس' : '👕 Clothing' },
        ].map(t => (
          <button
            key={t.val}
            onClick={() => setTab(t.val)}
            className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
            style={{
              background: tab === t.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
              border: tab === t.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
              color: tab === t.val ? 'white' : '#9ca3af',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'shoe' ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(6,182,212,0.2)' }}>
                {['US', 'UK', 'EU', isRTL ? 'طول (سم)' : 'Length (cm)'].map(h => (
                  <th key={h} className="py-2 px-3 text-cyan-400 font-bold text-center">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SHOE_SIZES.map((s, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                  <td className="py-2 px-3 text-center text-white">{s.us}</td>
                  <td className="py-2 px-3 text-center text-gray-300">{s.uk}</td>
                  <td className="py-2 px-3 text-center text-gray-300">{s.eu}</td>
                  <td className="py-2 px-3 text-center text-gray-300">{s.cm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(6,182,212,0.2)' }}>
                {[isRTL ? 'المقاس' : 'Size', 'US', 'UK', 'EU', isRTL ? 'الصدر (سم)' : 'Chest (cm)'].map(h => (
                  <th key={h} className="py-2 px-3 text-cyan-400 font-bold text-center">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CLOTHING_SIZES.map((s, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                  <td className="py-2 px-3 text-center text-cyan-400 font-bold">{s.label}</td>
                  <td className="py-2 px-3 text-center text-white">{s.us}</td>
                  <td className="py-2 px-3 text-center text-gray-300">{s.uk}</td>
                  <td className="py-2 px-3 text-center text-gray-300">{s.eu}</td>
                  <td className="py-2 px-3 text-center text-gray-300">{s.chest}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
