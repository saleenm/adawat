'use client'
import { useState } from 'react'

export default function WhatsappTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [country, setCountry] = useState('+966')
  const [link, setLink] = useState('')
  const [copied, setCopied] = useState(false)

  const COUNTRIES = [
    { code: '+966', flag: '🇸🇦', label: 'السعودية' },
    { code: '+971', flag: '🇦🇪', label: 'الإمارات' },
    { code: '+965', flag: '🇰🇼', label: 'الكويت' },
    { code: '+974', flag: '🇶🇦', label: 'قطر' },
    { code: '+973', flag: '🇧🇭', label: 'البحرين' },
    { code: '+968', flag: '🇴🇲', label: 'عُمان' },
    { code: '+20',  flag: '🇪🇬', label: 'مصر' },
    { code: '+1',   flag: '🇺🇸', label: 'USA' },
  ]

  const generate = () => {
    const cleanPhone = phone.replace(/\D/g, '')
    const cleanCountry = country.replace('+', '')
    const fullPhone = cleanCountry + cleanPhone
    const encodedMsg = encodeURIComponent(message)
    const url = `https://wa.me/${fullPhone}${encodedMsg ? `?text=${encodedMsg}` : ''}`
    setLink(url)
    setCopied(false)
  }

  const copy = () => {
    navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'الدولة' : 'Country'}</label>
        <div className="flex flex-wrap gap-2">
          {COUNTRIES.map(c => (
            <button key={c.code} onClick={() => setCountry(c.code)}
              className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
              style={{ background: country === c.code ? 'linear-gradient(135deg,#06b6d4,#3b82f6)' : 'rgba(255,255,255,0.04)', color: country === c.code ? '#fff' : '#9ca3af', border: `1px solid ${country === c.code ? 'transparent' : 'rgba(255,255,255,0.08)'}` }}>
              {c.flag} {c.label} ({c.code})
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'رقم الهاتف (بدون رمز الدولة)' : 'Phone Number (without country code)'}</label>
        <input className="tool-input" type="tel" value={phone} onChange={e => setPhone(e.target.value)}
          placeholder={isAr ? 'مثال: 0512345678' : 'e.g. 5123456789'} />
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'الرسالة الجاهزة (اختياري)' : 'Pre-filled Message (optional)'}</label>
        <textarea className="tool-input" rows={3} value={message} onChange={e => setMessage(e.target.value)}
          placeholder={isAr ? 'مثال: مرحباً، أريد الاستفسار عن...' : 'e.g. Hello, I would like to ask about...'} />
      </div>

      <button className="btn-primary w-full" onClick={generate}>
        {isAr ? '💬 أنشئ الرابط' : '💬 Generate Link'}
      </button>

      {link && (
        <div className="result-box space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-cyan-400 font-bold text-sm">{isAr ? 'رابط واتساب' : 'WhatsApp Link'}</span>
              <button onClick={copy} className="text-xs px-3 py-1.5 rounded-lg font-bold"
                style={{ background: copied ? 'rgba(34,197,94,0.15)' : 'rgba(6,182,212,0.1)', color: copied ? '#4ade80' : '#06b6d4', border: `1px solid ${copied ? 'rgba(34,197,94,0.3)' : 'rgba(6,182,212,0.2)'}` }}>
                {copied ? (isAr ? '✓ تم النسخ' : '✓ Copied!') : (isAr ? 'نسخ' : 'Copy')}
              </button>
            </div>
            <p className="text-xs text-gray-400 break-all bg-black/30 p-3 rounded-xl font-mono">{link}</p>
          </div>
          <a href={link} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm transition-opacity hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', color: '#fff' }}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            {isAr ? 'اختبر الرابط' : 'Test Link'}
          </a>
          <p className="text-xs text-gray-600 text-center">{isAr ? '💡 شارك هذا الرابط على موقعك وبطاقتك التجارية' : '💡 Share this link on your website and business card'}</p>
        </div>
      )}
    </div>
  )
}
