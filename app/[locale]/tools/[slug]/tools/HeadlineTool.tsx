'use client'
import { useState } from 'react'

const TEMPLATES_AR = [
  (kw: string) => `كيف ${kw} بطريقة سهلة في 2025`,
  (kw: string) => `${kw}: الدليل الشامل للمبتدئين`,
  (kw: string) => `أفضل 10 طرق لـ ${kw} لم تعرفها من قبل`,
  (kw: string) => `لماذا ${kw} أصبح ضرورياً في 2025؟`,
  (kw: string) => `الحقيقة الكاملة عن ${kw} التي لا يخبرك بها أحد`,
  (kw: string) => `احترف ${kw} في 7 أيام فقط`,
  (kw: string) => `اكتشفت سر ${kw} بعد سنوات من المحاولة`,
  (kw: string) => `${kw} في 5 خطوات لا تتجاوز 10 دقائق`,
  (kw: string) => `هل تعلم هذه الأشياء الـ7 عن ${kw}؟`,
  (kw: string) => `أخطاء تجنبها عند ${kw}`,
  (kw: string) => `${kw}: المقارنة التي كنت تبحث عنها`,
  (kw: string) => `جربت ${kw} لمدة شهر وهذا ما حدث`,
  (kw: string) => `قبل أن تبدأ ${kw} اقرأ هذا أولاً`,
  (kw: string) => `${kw} مجاناً بدون خبرة سابقة`,
  (kw: string) => `نصيحتي الذهبية في ${kw} التي غيّرت حياتي`,
]

const TEMPLATES_EN = [
  (kw: string) => `How to ${kw} the Easy Way in 2025`,
  (kw: string) => `The Ultimate Beginner's Guide to ${kw}`,
  (kw: string) => `10 Best Ways to ${kw} You Never Knew`,
  (kw: string) => `Why ${kw} Is Essential in 2025`,
  (kw: string) => `The Complete Truth About ${kw} Nobody Tells You`,
  (kw: string) => `Master ${kw} in Just 7 Days`,
  (kw: string) => `I Tried ${kw} for 30 Days — Here's What Happened`,
  (kw: string) => `${kw} in 5 Steps That Take Less Than 10 Minutes`,
  (kw: string) => `Do You Know These 7 Things About ${kw}?`,
  (kw: string) => `Mistakes to Avoid When Doing ${kw}`,
  (kw: string) => `${kw}: The Comparison You've Been Looking For`,
  (kw: string) => `${kw} for Free with No Prior Experience`,
  (kw: string) => `Read This Before You Start ${kw}`,
  (kw: string) => `My Golden Tip for ${kw} That Changed Everything`,
  (kw: string) => `Why Most People Fail at ${kw} (And How to Succeed)`,
]

export default function HeadlineTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [keyword, setKeyword] = useState('')
  const [headlines, setHeadlines] = useState<string[]>([])
  const [copied, setCopied] = useState<number | null>(null)

  const generate = () => {
    if (!keyword.trim()) return
    const templates = isAr ? TEMPLATES_AR : TEMPLATES_EN
    setHeadlines(templates.map(t => t(keyword.trim())))
  }

  const copy = (text: string, i: number) => {
    navigator.clipboard.writeText(text)
    setCopied(i)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'الكلمة المفتاحية أو الموضوع' : 'Keyword or Topic'}</label>
        <input className="tool-input" value={keyword} onChange={e => setKeyword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && generate()}
          placeholder={isAr ? 'مثال: تعلم البرمجة، خسارة الوزن، كسب المال...' : 'e.g. learn coding, weight loss, make money...'} />
      </div>

      <button className="btn-primary w-full" onClick={generate}>
        {isAr ? '✨ أنشئ العناوين' : '✨ Generate Headlines'}
      </button>

      {headlines.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-gray-400">{isAr ? `${headlines.length} عنوان جاهز — انقر لنسخ أي عنوان` : `${headlines.length} headlines ready — click to copy`}</p>
          {headlines.map((h, i) => (
            <button key={i} onClick={() => copy(h, i)}
              className="w-full text-right p-4 rounded-xl transition-all text-sm text-gray-200 leading-snug flex items-center justify-between gap-3 group"
              style={{ background: 'rgba(6,182,212,0.04)', border: `1px solid ${copied === i ? 'rgba(34,197,94,0.4)' : 'rgba(6,182,212,0.12)'}` }}>
              <span className="flex-1 text-start">{h}</span>
              <span className="text-xs flex-shrink-0 font-bold" style={{ color: copied === i ? '#4ade80' : '#06b6d4' }}>
                {copied === i ? '✓' : (isAr ? 'نسخ' : 'Copy')}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
