'use client'
import { useState } from 'react'

type Category = 'length' | 'weight' | 'temperature' | 'area'

const UNITS: Record<Category, { key: string; labelAr: string; labelEn: string }[]> = {
  length: [
    { key: 'mm', labelAr: 'ملليمتر', labelEn: 'Millimeter' },
    { key: 'cm', labelAr: 'سنتيمتر', labelEn: 'Centimeter' },
    { key: 'm', labelAr: 'متر', labelEn: 'Meter' },
    { key: 'km', labelAr: 'كيلومتر', labelEn: 'Kilometer' },
    { key: 'inch', labelAr: 'بوصة', labelEn: 'Inch' },
    { key: 'foot', labelAr: 'قدم', labelEn: 'Foot' },
    { key: 'mile', labelAr: 'ميل', labelEn: 'Mile' },
  ],
  weight: [
    { key: 'g', labelAr: 'جرام', labelEn: 'Gram' },
    { key: 'kg', labelAr: 'كيلوجرام', labelEn: 'Kilogram' },
    { key: 'lb', labelAr: 'رطل', labelEn: 'Pound' },
    { key: 'oz', labelAr: 'أونصة', labelEn: 'Ounce' },
    { key: 'ton', labelAr: 'طن', labelEn: 'Ton' },
  ],
  temperature: [
    { key: 'C', labelAr: 'مئوية °C', labelEn: 'Celsius °C' },
    { key: 'F', labelAr: 'فهرنهايت °F', labelEn: 'Fahrenheit °F' },
    { key: 'K', labelAr: 'كلفن K', labelEn: 'Kelvin K' },
  ],
  area: [
    { key: 'm2', labelAr: 'متر مربع', labelEn: 'Square meter' },
    { key: 'km2', labelAr: 'كيلومتر مربع', labelEn: 'Square kilometer' },
    { key: 'ft2', labelAr: 'قدم مربع', labelEn: 'Square foot' },
    { key: 'acre', labelAr: 'فدان', labelEn: 'Acre' },
    { key: 'hectare', labelAr: 'هكتار', labelEn: 'Hectare' },
  ],
}

// Convert to base unit
function toBase(val: number, unit: string, cat: Category): number {
  if (cat === 'length') {
    const factors: Record<string, number> = { mm: 0.001, cm: 0.01, m: 1, km: 1000, inch: 0.0254, foot: 0.3048, mile: 1609.344 }
    return val * factors[unit]
  }
  if (cat === 'weight') {
    const factors: Record<string, number> = { g: 0.001, kg: 1, lb: 0.453592, oz: 0.0283495, ton: 1000 }
    return val * factors[unit]
  }
  if (cat === 'temperature') {
    if (unit === 'C') return val
    if (unit === 'F') return (val - 32) * 5 / 9
    return val - 273.15
  }
  if (cat === 'area') {
    const factors: Record<string, number> = { m2: 1, km2: 1000000, ft2: 0.092903, acre: 4046.86, hectare: 10000 }
    return val * factors[unit]
  }
  return val
}

function fromBase(val: number, unit: string, cat: Category): number {
  if (cat === 'length') {
    const factors: Record<string, number> = { mm: 0.001, cm: 0.01, m: 1, km: 1000, inch: 0.0254, foot: 0.3048, mile: 1609.344 }
    return val / factors[unit]
  }
  if (cat === 'weight') {
    const factors: Record<string, number> = { g: 0.001, kg: 1, lb: 0.453592, oz: 0.0283495, ton: 1000 }
    return val / factors[unit]
  }
  if (cat === 'temperature') {
    if (unit === 'C') return val
    if (unit === 'F') return val * 9 / 5 + 32
    return val + 273.15
  }
  if (cat === 'area') {
    const factors: Record<string, number> = { m2: 1, km2: 1000000, ft2: 0.092903, acre: 4046.86, hectare: 10000 }
    return val / factors[unit]
  }
  return val
}

export default function UnitTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [cat, setCat] = useState<Category>('length')
  const [from, setFrom] = useState('m')
  const [to, setTo] = useState('km')
  const [value, setValue] = useState('')
  const [result, setResult] = useState<number | null>(null)

  const cats = [
    { val: 'length' as Category, label: isRTL ? 'طول' : 'Length' },
    { val: 'weight' as Category, label: isRTL ? 'وزن' : 'Weight' },
    { val: 'temperature' as Category, label: isRTL ? 'حرارة' : 'Temp' },
    { val: 'area' as Category, label: isRTL ? 'مساحة' : 'Area' },
  ]

  const handleCatChange = (c: Category) => {
    setCat(c)
    setFrom(UNITS[c][0].key)
    setTo(UNITS[c][1].key)
    setResult(null)
  }

  const convert = () => {
    const v = parseFloat(value)
    if (isNaN(v)) return
    const base = toBase(v, from, cat)
    setResult(fromBase(base, to, cat))
  }

  const units = UNITS[cat]

  return (
    <div>
      <div className="flex gap-2 mb-5 flex-wrap">
        {cats.map(c => (
          <button
            key={c.val}
            onClick={() => handleCatChange(c.val)}
            className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
            style={{
              background: cat === c.val ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
              border: cat === c.val ? 'none' : '1px solid rgba(6,182,212,0.2)',
              color: cat === c.val ? 'white' : '#9ca3af',
            }}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'القيمة' : 'Value'}</label>
          <input className="tool-input" type="number" value={value} onChange={e => setValue(e.target.value)} placeholder="1" />
        </div>
        <div className="flex gap-3">
          <div className="flex-1">
            <label className="tool-label">{isRTL ? 'من' : 'From'}</label>
            <select className="tool-select" value={from} onChange={e => setFrom(e.target.value)}>
              {units.map(u => <option key={u.key} value={u.key}>{isRTL ? u.labelAr : u.labelEn}</option>)}
            </select>
          </div>
          <div className="flex-1">
            <label className="tool-label">{isRTL ? 'إلى' : 'To'}</label>
            <select className="tool-select" value={to} onChange={e => setTo(e.target.value)}>
              {units.map(u => <option key={u.key} value={u.key}>{isRTL ? u.labelAr : u.labelEn}</option>)}
            </select>
          </div>
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={convert}>{isRTL ? 'حوّل' : 'Convert'}</button>
      {result !== null && (
        <div className="result-box text-center">
          <div className="text-gray-400 text-sm mb-2">{value} {from} =</div>
          <div className="text-3xl font-black text-cyan-400">
            {result.toFixed(6).replace(/\.?0+$/, '')} {to}
          </div>
        </div>
      )}
    </div>
  )
}
