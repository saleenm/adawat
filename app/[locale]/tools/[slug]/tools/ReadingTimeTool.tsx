'use client'
import { useState } from 'react'

export default function ReadingTimeTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [text, setText] = useState('')

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  const charCount = text.length
  const readingMins = Math.ceil(wordCount / 200)
  const speakingMins = Math.ceil(wordCount / 130)

  return (
    <div className="space-y-4" dir={isRTL ? 'rtl' : 'ltr'}>
      <textarea value={text} onChange={e => setText(e.target.value)}
        rows={8} placeholder={isRTL ? 'الصق نصك هنا...' : 'Paste your text here...'}
        className="w-full bg-ink/5 border border-line rounded-xl px-4 py-3 text-ink outline-none focus:border-brand resize-none text-sm" />
      {text.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: isRTL ? 'كلمة' : 'Words', value: wordCount.toLocaleString() },
            { label: isRTL ? 'حرف' : 'Chars', value: charCount.toLocaleString() },
            { label: isRTL ? 'وقت القراءة' : 'Read Time', value: `${readingMins} ${isRTL ? 'د' : 'min'}` },
            { label: isRTL ? 'وقت النطق' : 'Speak Time', value: `${speakingMins} ${isRTL ? 'د' : 'min'}` },
          ].map(item => (
            <div key={item.label} className="rounded-xl p-3 text-center" style={{ background: 'rgba(14,107,69,0.08)', border: '1px solid rgba(14,107,69,0.2)' }}>
              <div className="text-2xl font-black text-brand">{item.value}</div>
              <div className="text-xs text-mute mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
