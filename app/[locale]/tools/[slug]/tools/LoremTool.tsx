'use client'
import { useState } from 'react'

const LOREM_EN = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'

const LOREM_AR = 'هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربي. يمكنك استخدام هذا النص في تصميماتك لاختبار مظهر النصوص العربية. النص الآن لا يعبر عن أي محتوى حقيقي بل هو مجرد نص للاختبار والتأمل في جماليات الخط العربي.'

export default function LoremTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [lang, setLang] = useState<'ar' | 'en'>('ar')
  const [count, setCount] = useState(3)
  const [type, setType] = useState<'paragraphs' | 'words'>('paragraphs')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    const source = lang === 'ar' ? LOREM_AR : LOREM_EN
    if (type === 'paragraphs') {
      setResult(Array.from({ length: count }, () => source).join('\n\n'))
    } else {
      const words = source.split(' ')
      const selected = []
      for (let i = 0; i < count; i++) selected.push(words[i % words.length])
      setResult(selected.join(' '))
    }
  }

  const copy = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <div className="space-y-4 mb-5">
        <div>
          <label className="tool-label">{isRTL ? 'لغة النص' : 'Text language'}</label>
          <div className="flex gap-2">
            {[
              { val: 'ar' as const, label: 'عربي' },
              { val: 'en' as const, label: 'English' },
            ].map(l => (
              <button
                key={l.val}
                onClick={() => setLang(l.val)}
                className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: lang === l.val ? '#0E6B45' : 'rgba(24,35,28,0.04)',
                  border: lang === l.val ? 'none' : '1px solid rgba(14,107,69,0.2)',
                  color: lang === l.val ? 'white' : '#4F5D55',
                }}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="tool-label">{isRTL ? 'نوع الإخراج' : 'Output type'}</label>
          <div className="flex gap-2">
            {[
              { val: 'paragraphs' as const, label: isRTL ? 'فقرات' : 'Paragraphs' },
              { val: 'words' as const, label: isRTL ? 'كلمات' : 'Words' },
            ].map(t => (
              <button
                key={t.val}
                onClick={() => setType(t.val)}
                className="flex-1 py-2 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: type === t.val ? '#0E6B45' : 'rgba(24,35,28,0.04)',
                  border: type === t.val ? 'none' : '1px solid rgba(14,107,69,0.2)',
                  color: type === t.val ? 'white' : '#4F5D55',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="tool-label">{isRTL ? `العدد: ${count}` : `Count: ${count}`}</label>
          <input type="range" min={1} max={type === 'paragraphs' ? 10 : 200} value={count} onChange={e => setCount(parseInt(e.target.value))} />
        </div>
      </div>
      <button className="btn-primary w-full mb-5" onClick={generate}>{isRTL ? 'أنشئ النص' : 'Generate Text'}</button>
      {result && (
        <div className="result-box">
          <div className="flex justify-between items-center mb-3">
            <span className="text-mute text-sm">{isRTL ? 'النص التجريبي' : 'Placeholder text'}</span>
            <button
              className="text-xs px-3 py-1 rounded-lg font-bold"
              style={{ background: 'rgba(14,107,69,0.1)', color: '#0E6B45', border: '1px solid rgba(14,107,69,0.2)' }}
              onClick={copy}
            >
              {copied ? (isRTL ? '✓ تم!' : '✓ Done!') : (isRTL ? 'نسخ' : 'Copy')}
            </button>
          </div>
          <p className="text-ink text-sm leading-relaxed whitespace-pre-wrap" dir={lang === 'ar' ? 'rtl' : 'ltr'}>{result}</p>
        </div>
      )}
    </div>
  )
}
