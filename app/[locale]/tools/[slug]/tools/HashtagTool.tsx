'use client'
import { useState } from 'react'

const HASHTAG_DB: Record<string, string[]> = {
  food: ['#food','#foodie','#foodphotography','#instafood','#yummy','#delicious','#homecooking','#recipe','#foodlover','#healthyfood','#طعام','#أكل','#مطبخ','#وصفة','#شهيوات','#طبخ','#أكلات','#مطاعم','#حلويات','#فطور'],
  travel: ['#travel','#travelphotography','#wanderlust','#travelgram','#explore','#adventure','#vacation','#instatravel','#سفر','#رحلات','#سياحة','#استكشاف','#مغامرة','#طبيعة','#مناظر','#عطلة','#شتاء','#صيف','#جولة','#ترحال'],
  fitness: ['#fitness','#gym','#workout','#motivation','#fitlife','#health','#bodybuilding','#training','#لياقة','#رياضة','#تمارين','#صالةرياضية','#صحة','#جسم','#تضخيم','#خسارة_وزن','#تخسيس','#رشاقة','#عضلات','#cardio'],
  business: ['#business','#entrepreneur','#startup','#success','#motivation','#money','#investment','#marketing','#أعمال','#ريادة','#نجاح','#مال','#استثمار','#تسويق','#مشروع','#تجارة','#ربح','#حرية_مالية','#ريادة_الأعمال','#دخل_إضافي'],
  fashion: ['#fashion','#style','#ootd','#outfit','#fashionblogger','#beauty','#model','#موضة','#ستايل','#أزياء','#لوك','#تصميم','#ملابس','#إطلالة','#جمال','#عباية','#فساتين','#شنط','#كشخة','#تجميل'],
  tech: ['#technology','#tech','#coding','#programming','#AI','#software','#developer','#innovation','#تقنية','#برمجة','#ذكاء_اصطناعي','#تطوير','#مبرمج','#كمبيوتر','#هاتف','#تطبيق','#مواقع','#أندرويد','#آيفون','#جديد'],
  education: ['#education','#learning','#study','#student','#knowledge','#school','#university','#تعليم','#تعلم','#دراسة','#طالب','#معرفة','#جامعة','#مدرسة','#كتب','#ثقافة','#علم','#مذاكرة','#توعية','#نصائح'],
  default: ['#viral','#trending','#explore','#fyp','#foryou','#reels','#shorts','#content','#creator','#daily','#استكشاف','#محتوى','#يومي','#متابعون','#صانع_محتوى','#reels_arab','#ترند','#مشهور','#منشور','#سوشيال_ميديا'],
}

const detect = (text: string): string => {
  const t = text.toLowerCase()
  if (/food|أكل|طعام|مطبخ|وصفة|cook|recipe/.test(t)) return 'food'
  if (/travel|سفر|رحل|سياح/.test(t)) return 'travel'
  if (/gym|fitness|رياضة|تمرين|لياقة|workout/.test(t)) return 'fitness'
  if (/business|أعمال|تجارة|مشروع|ريادة/.test(t)) return 'business'
  if (/fashion|موضة|ملابس|ستايل/.test(t)) return 'fashion'
  if (/tech|تقنية|برمجة|ذكاء/.test(t)) return 'tech'
  if (/education|تعليم|دراسة|طالب/.test(t)) return 'education'
  return 'default'
}

export default function HashtagTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState<'instagram' | 'tiktok'>('instagram')
  const [tags, setTags] = useState<string[]>([])
  const [copied, setCopied] = useState(false)

  const generate = () => {
    if (!topic.trim()) return
    const cat = detect(topic)
    const base = HASHTAG_DB[cat]
    const def = HASHTAG_DB.default
    const combined = [...new Set([...base, ...def])]
    const count = platform === 'instagram' ? 20 : 10
    setTags(combined.slice(0, count))
    setCopied(false)
  }

  const copy = () => {
    navigator.clipboard.writeText(tags.join(' '))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'موضوع المنشور أو الفيديو' : 'Post or Video Topic'}</label>
        <input
          className="tool-input"
          placeholder={isAr ? 'مثال: وصفة طبخ سهلة، رحلة إلى دبي، تمارين رياضية...' : 'e.g. easy cooking recipe, Dubai trip, workout...'}
          value={topic}
          onChange={e => setTopic(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && generate()}
        />
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'المنصة' : 'Platform'}</label>
        <div className="flex gap-3">
          {(['instagram', 'tiktok'] as const).map(p => (
            <button key={p} onClick={() => setPlatform(p)}
              className="px-4 py-2 rounded-xl text-sm font-bold transition-all"
              style={{ background: platform === p ? 'linear-gradient(135deg,#06b6d4,#3b82f6)' : 'rgba(255,255,255,0.04)', color: platform === p ? '#fff' : '#6b7280', border: `1px solid ${platform === p ? 'transparent' : 'rgba(255,255,255,0.08)'}` }}>
              {p === 'instagram' ? '📸 Instagram (20)' : '🎵 TikTok (10)'}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-primary w-full" onClick={generate}>
        {isAr ? '✨ أنشئ الهاشتاغات' : '✨ Generate Hashtags'}
      </button>

      {tags.length > 0 && (
        <div className="result-box">
          <div className="flex items-center justify-between mb-4">
            <span className="text-cyan-400 font-bold text-sm">{tags.length} {isAr ? 'هاشتاغ جاهز' : 'hashtags ready'}</span>
            <button onClick={copy} className="text-xs px-3 py-1.5 rounded-lg font-bold transition-colors"
              style={{ background: copied ? 'rgba(34,197,94,0.15)' : 'rgba(6,182,212,0.1)', color: copied ? '#4ade80' : '#06b6d4', border: `1px solid ${copied ? 'rgba(34,197,94,0.3)' : 'rgba(6,182,212,0.2)'}` }}>
              {copied ? (isAr ? '✓ تم النسخ' : '✓ Copied!') : (isAr ? 'نسخ الكل' : 'Copy All')}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map(tag => (
              <span key={tag} className="text-sm px-3 py-1 rounded-full"
                style={{ background: 'rgba(6,182,212,0.08)', color: '#67e8f9', border: '1px solid rgba(6,182,212,0.2)' }}>
                {tag}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-600 mt-4">{isAr ? '💡 الصق هذه الهاشتاغات مباشرة في منشورك' : '💡 Paste these hashtags directly in your post'}</p>
        </div>
      )}
    </div>
  )
}
