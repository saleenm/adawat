'use client'
import { useState } from 'react'

export default function PromptBuilderTool({ locale }: { locale: string }) {
  const isAr = locale === 'ar'
  const [subject, setSubject] = useState('')
  const [style, setStyle] = useState('realistic')
  const [lighting, setLighting] = useState('natural light')
  const [mood, setMood] = useState('cinematic')
  const [extra, setExtra] = useState('')
  const [prompt, setPrompt] = useState('')
  const [copied, setCopied] = useState(false)

  const styles = ['realistic', 'anime', 'oil painting', 'watercolor', 'digital art', '3D render', 'photorealistic', 'sketch', 'minimalist', 'vintage']
  const lightings = ['natural light', 'golden hour', 'studio lighting', 'neon glow', 'dramatic shadows', 'soft light', 'backlight', 'sunset']
  const moods = ['cinematic', 'dreamy', 'dark', 'vibrant', 'peaceful', 'epic', 'mysterious', 'cozy', 'futuristic', 'romantic']

  const build = () => {
    if (!subject.trim()) return
    const parts = [
      subject,
      style !== 'realistic' ? `${style} style` : '',
      lighting,
      `${mood} mood`,
      'highly detailed',
      '8k resolution',
      'professional photography',
      extra,
    ].filter(Boolean)
    setPrompt(parts.join(', '))
    setCopied(false)
  }

  const copy = () => {
    navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const SelectRow = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) => (
    <div>
      <label className="block text-sm text-gray-400 mb-2">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map(o => (
          <button key={o} onClick={() => onChange(o)}
            className="text-xs px-3 py-1.5 rounded-lg transition-all font-medium"
            style={{ background: value === o ? 'linear-gradient(135deg,#06b6d4,#3b82f6)' : 'rgba(255,255,255,0.04)', color: value === o ? '#fff' : '#9ca3af', border: `1px solid ${value === o ? 'transparent' : 'rgba(255,255,255,0.08)'}` }}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'ما الذي تريد رسمه؟' : 'What do you want to generate?'}</label>
        <input className="tool-input" value={subject} onChange={e => setSubject(e.target.value)}
          placeholder={isAr ? 'مثال: امرأة تقرأ كتاباً في مكتبة قديمة...' : 'e.g. a woman reading a book in an old library...'} />
      </div>

      <SelectRow label={isAr ? 'الأسلوب الفني' : 'Art Style'} value={style} onChange={setStyle} options={styles} />
      <SelectRow label={isAr ? 'الإضاءة' : 'Lighting'} value={lighting} onChange={setLighting} options={lightings} />
      <SelectRow label={isAr ? 'المزاج العام' : 'Mood'} value={mood} onChange={setMood} options={moods} />

      <div>
        <label className="block text-sm text-gray-400 mb-2">{isAr ? 'إضافات اختيارية' : 'Optional extras'}</label>
        <input className="tool-input" value={extra} onChange={e => setExtra(e.target.value)}
          placeholder={isAr ? 'مثال: تفاصيل إضافية، ألوان، عناصر...' : 'e.g. extra details, colors, elements...'} />
      </div>

      <button className="btn-primary w-full" onClick={build}>
        {isAr ? '✨ أنشئ البرومبت' : '✨ Build Prompt'}
      </button>

      {prompt && (
        <div className="result-box space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-cyan-400 font-bold text-sm">{isAr ? 'البرومبت الجاهز' : 'Ready Prompt'}</span>
            <button onClick={copy} className="text-xs px-3 py-1.5 rounded-lg font-bold transition-colors"
              style={{ background: copied ? 'rgba(34,197,94,0.15)' : 'rgba(6,182,212,0.1)', color: copied ? '#4ade80' : '#06b6d4', border: `1px solid ${copied ? 'rgba(34,197,94,0.3)' : 'rgba(6,182,212,0.2)'}` }}>
              {copied ? '✓' : (isAr ? 'نسخ' : 'Copy')}
            </button>
          </div>
          <p className="text-white text-sm leading-relaxed font-mono bg-black/30 p-3 rounded-xl">{prompt}</p>
          <p className="text-xs text-gray-600">{isAr ? '💡 الصق هذا النص مباشرة في Midjourney أو DALL-E أو Stable Diffusion' : '💡 Paste this directly into Midjourney, DALL-E or Stable Diffusion'}</p>
        </div>
      )}
    </div>
  )
}
