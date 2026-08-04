'use client'
import { useState } from 'react'

export default function WordCountTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)

  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const chars = text.length
  const charsNoSpaces = text.replace(/\s/g, '').length
  const sentences = text.trim() ? text.split(/[.!?؟،\n]+/).filter(s => s.trim()).length : 0
  const paragraphs = text.trim() ? text.split(/\n\s*\n/).filter(p => p.trim()).length : 0
  const readingTime = Math.ceil(words / 200)

  const copyStats = async () => {
    const stats = `${isRTL ? 'الكلمات' : 'Words'}: ${words}\n${isRTL ? 'الحروف' : 'Characters'}: ${chars}\n${isRTL ? 'الجمل' : 'Sentences'}: ${sentences}`
    await navigator.clipboard.writeText(stats)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <div className="mb-5">
        <label className="tool-label">{isRTL ? 'أدخل النص هنا' : 'Enter your text here'}</label>
        <textarea
          className="tool-textarea"
          style={{ minHeight: 180 }}
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={isRTL ? 'اكتب أو الصق نصك هنا...' : 'Type or paste your text here...'}
          dir={isRTL ? 'rtl' : 'ltr'}
        />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {[
          { label: isRTL ? 'الكلمات' : 'Words', value: words },
          { label: isRTL ? 'الحروف (مع مسافات)' : 'Characters (with spaces)', value: chars },
          { label: isRTL ? 'الحروف (بدون مسافات)' : 'Characters (no spaces)', value: charsNoSpaces },
          { label: isRTL ? 'الجمل' : 'Sentences', value: sentences },
          { label: isRTL ? 'الفقرات' : 'Paragraphs', value: paragraphs },
          { label: isRTL ? `وقت القراءة (دقيقة)` : 'Reading time (min)', value: readingTime },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="p-3 rounded-xl text-center"
            style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)' }}
          >
            <div className="text-2xl font-black text-cyan-400">{value}</div>
            <div className="text-gray-500 text-xs mt-1">{label}</div>
          </div>
        ))}
      </div>
      <button className="btn-secondary w-full mt-4" onClick={copyStats}>
        {copied ? (isRTL ? '✓ تم النسخ!' : '✓ Copied!') : (isRTL ? 'نسخ الإحصاءات' : 'Copy Stats')}
      </button>
    </div>
  )
}
