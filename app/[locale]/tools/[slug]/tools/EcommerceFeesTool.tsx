'use client'
import { useState } from 'react'

const PLATFORMS = {
  stripe:  { name: 'Stripe',  pct: 2.9, fixed: 0.30 },
  paypal:  { name: 'PayPal',  pct: 3.49, fixed: 0.49 },
  shopify: { name: 'Shopify', pct: 2.0, fixed: 0.30 },
  amazon:  { name: 'Amazon',  pct: 15.0, fixed: 0 },
  noon:    { name: 'Noon',    pct: 10.0, fixed: 0 },
}

type Platform = keyof typeof PLATFORMS

export default function EcommerceFeesTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [price, setPrice] = useState('')
  const [selected, setSelected] = useState<Platform[]>(['stripe', 'paypal'])

  const toggle = (p: Platform) =>
    setSelected(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p])

  const results = selected.map(p => {
    const pl = PLATFORMS[p]
    const fee = parseFloat(price) * (pl.pct / 100) + pl.fixed
    return { ...pl, fee, net: parseFloat(price) - fee, pctLabel: `${pl.pct}%${pl.fixed ? ` + $${pl.fixed}` : ''}` }
  })

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'سعر المنتج أو المبيعات ($)' : 'Product Price or Sales ($)'}</label>
        <input className="tool-input" type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="100" />
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'اختر المنصات' : 'Select Platforms'}</label>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PLATFORMS) as Platform[]).map(p => (
            <button key={p} onClick={() => toggle(p)}
              className="px-4 py-2 rounded-xl text-sm font-bold transition-all"
              style={{ background: selected.includes(p) ? 'linear-gradient(135deg,#06b6d4,#3b82f6)' : 'rgba(255,255,255,0.04)', color: selected.includes(p) ? '#fff' : '#6b7280', border: `1px solid ${selected.includes(p) ? 'transparent' : 'rgba(255,255,255,0.08)'}` }}>
              {PLATFORMS[p].name}
            </button>
          ))}
        </div>
      </div>

      {price && results.length > 0 && (
        <div className="space-y-3">
          {results.map(r => (
            <div key={r.name} className="result-box">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-white">{r.name}</span>
                <span className="text-xs text-gray-500">{r.pctLabel}</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                <div>
                  <p className="text-gray-500 text-xs mb-1">{isAr ? 'السعر الأصلي' : 'Price'}</p>
                  <p className="font-bold text-white">${parseFloat(price).toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs mb-1">{isAr ? 'العمولة' : 'Fee'}</p>
                  <p className="font-bold text-red-400">-${r.fee.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs mb-1">{isAr ? 'صافي الربح' : 'Net'}</p>
                  <p className="font-bold text-cyan-400">${r.net.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
