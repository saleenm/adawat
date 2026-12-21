'use client'
import { useState, useRef } from 'react'
import QRCode from 'qrcode'

export default function QrCodeTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [text, setText] = useState('')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [generating, setGenerating] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generate = async () => {
    if (!text.trim()) return
    setGenerating(true)
    try {
      const dataUrl = await QRCode.toDataURL(text, {
        width: 300,
        margin: 2,
        color: { dark: '#000000', light: '#ffffff' },
        errorCorrectionLevel: 'H',
      })
      setQrDataUrl(dataUrl)
    } catch (err) {
      console.error(err)
    }
    setGenerating(false)
  }

  const download = () => {
    const a = document.createElement('a')
    a.href = qrDataUrl
    a.download = 'qrcode.png'
    a.click()
  }

  const presets = [
    { label: 'https://...', value: 'https://adawat.saleenm.workers.dev' },
    { label: isRTL ? 'واتساب' : 'WhatsApp', value: 'https://wa.me/966500000000' },
    { label: isRTL ? 'نص' : 'Text', value: isRTL ? 'مرحباً بالعالم!' : 'Hello World!' },
  ]

  return (
    <div>
      <div className="mb-5">
        <label className="tool-label">{isRTL ? 'النص أو الرابط' : 'Text or URL'}</label>
        <textarea
          className="tool-textarea"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={isRTL ? 'أدخل رابطاً أو نصاً أو رقم هاتف...' : 'Enter a URL, text or phone number...'}
          rows={3}
        />
        <div className="flex gap-2 mt-2">
          {presets.map(p => (
            <button
              key={p.label}
              onClick={() => setText(p.value)}
              className="text-xs px-3 py-1.5 rounded-lg transition-all"
              style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.15)', color: '#06b6d4' }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={generate} disabled={generating}>
        {generating ? '...' : (isRTL ? 'أنشئ رمز QR' : 'Generate QR Code')}
      </button>
      {qrDataUrl && (
        <div className="result-box text-center">
          <img
            src={qrDataUrl}
            alt="QR Code"
            className="mx-auto rounded-xl mb-4"
            style={{ width: 200, height: 200, imageRendering: 'pixelated' }}
          />
          <canvas ref={canvasRef} style={{ display: 'none' }} />
          <button className="btn-secondary" onClick={download}>
            ⬇️ {isRTL ? 'تحميل PNG' : 'Download PNG'}
          </button>
        </div>
      )}
    </div>
  )
}
