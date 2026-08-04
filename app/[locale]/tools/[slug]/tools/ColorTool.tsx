'use client'
import { useState } from 'react'

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
    : null
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
}

export default function ColorTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [hex, setHex] = useState('#06b6d4')
  const [pickerColor, setPickerColor] = useState('#06b6d4')
  const [result, setResult] = useState<{ rgb: { r: number; g: number; b: number }; hsl: { h: number; s: number; l: number } } | null>(null)
  const [copied, setCopied] = useState('')

  const convert = () => {
    const rgb = hexToRgb(hex)
    if (!rgb) return
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b)
    setResult({ rgb, hsl })
  }

  const handlePicker = (val: string) => {
    setPickerColor(val)
    setHex(val)
    const rgb = hexToRgb(val)
    if (!rgb) return
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b)
    setResult({ rgb, hsl })
  }

  const copy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'اختر لوناً' : 'Pick a color'}</label>
          <div className="flex gap-3 items-center">
            <input
              type="color"
              value={pickerColor}
              onChange={e => handlePicker(e.target.value)}
              className="w-16 h-12 rounded-xl cursor-pointer border-0 bg-transparent"
              style={{ border: '2px solid rgba(6,182,212,0.3)' }}
            />
            <div
              className="w-12 h-12 rounded-xl border-2 flex-shrink-0"
              style={{ background: hex, borderColor: 'rgba(6,182,212,0.3)' }}
            />
          </div>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'أو أدخل كود HEX' : 'Or enter HEX code'}</label>
          <input
            className="tool-input font-mono"
            value={hex}
            onChange={e => setHex(e.target.value)}
            placeholder="#06b6d4"
            maxLength={7}
            dir="ltr"
          />
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={convert}>{isRTL ? 'حوّل اللون' : 'Convert Color'}</button>
      {result && (
        <div className="result-box space-y-3">
          <div className="h-20 rounded-xl mb-4" style={{ background: hex }} />
          {[
            { key: 'hex', label: 'HEX', value: hex.toUpperCase() },
            { key: 'rgb', label: 'RGB', value: `rgb(${result.rgb.r}, ${result.rgb.g}, ${result.rgb.b})` },
            { key: 'hsl', label: 'HSL', value: `hsl(${result.hsl.h}, ${result.hsl.s}%, ${result.hsl.l}%)` },
          ].map(({ key, label, value }) => (
            <div key={key} className="flex justify-between items-center border-b border-cyan-900/20 pb-2">
              <span className="text-gray-400 text-sm font-bold">{label}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-cyan-400">{value}</span>
                <button
                  className="text-xs px-2 py-0.5 rounded font-bold"
                  style={{ background: 'rgba(6,182,212,0.1)', color: copied === key ? '#34d399' : '#06b6d4' }}
                  onClick={() => copy(value, key)}
                >
                  {copied === key ? '✓' : (isRTL ? 'نسخ' : 'Copy')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
