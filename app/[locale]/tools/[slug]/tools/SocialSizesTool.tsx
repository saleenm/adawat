'use client'
import { useState } from 'react'

const PLATFORMS = [
  {
    name: 'Instagram',
    icon: '📸',
    sizes: [
      { type: 'Post Square', w: 1080, h: 1080 },
      { type: 'Post Portrait', w: 1080, h: 1350 },
      { type: 'Post Landscape', w: 1080, h: 566 },
      { type: 'Story / Reel', w: 1080, h: 1920 },
      { type: 'Profile Picture', w: 110, h: 110 },
    ],
  },
  {
    name: 'Twitter / X',
    icon: '🐦',
    sizes: [
      { type: 'Post Image', w: 1600, h: 900 },
      { type: 'Profile Picture', w: 400, h: 400 },
      { type: 'Header / Banner', w: 1500, h: 500 },
    ],
  },
  {
    name: 'YouTube',
    icon: '▶️',
    sizes: [
      { type: 'Thumbnail', w: 1280, h: 720 },
      { type: 'Channel Art', w: 2560, h: 1440 },
      { type: 'Profile Picture', w: 800, h: 800 },
    ],
  },
  {
    name: 'Snapchat',
    icon: '👻',
    sizes: [
      { type: 'Snap / Story', w: 1080, h: 1920 },
      { type: 'Ad', w: 1080, h: 1920 },
    ],
  },
  {
    name: 'TikTok',
    icon: '🎵',
    sizes: [
      { type: 'Video', w: 1080, h: 1920 },
      { type: 'Profile Picture', w: 200, h: 200 },
    ],
  },
  {
    name: 'Facebook',
    icon: '👍',
    sizes: [
      { type: 'Post Image', w: 1200, h: 630 },
      { type: 'Cover Photo', w: 820, h: 312 },
      { type: 'Profile Picture', w: 170, h: 170 },
      { type: 'Story', w: 1080, h: 1920 },
    ],
  },
  {
    name: 'LinkedIn',
    icon: '💼',
    sizes: [
      { type: 'Post Image', w: 1200, h: 627 },
      { type: 'Cover Photo', w: 1584, h: 396 },
      { type: 'Profile Picture', w: 400, h: 400 },
    ],
  },
]

export default function SocialSizesTool({ locale }: { locale: string }) {
  const isRTL = locale === 'ar'
  const [selected, setSelected] = useState('Instagram')
  const platform = PLATFORMS.find(p => p.name === selected) ?? PLATFORMS[0]

  return (
    <div>
      <div className="flex gap-2 flex-wrap mb-5">
        {PLATFORMS.map(p => (
          <button
            key={p.name}
            onClick={() => setSelected(p.name)}
            className="py-1.5 px-3 rounded-xl text-sm font-bold transition-all"
            style={{
              background: selected === p.name ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'rgba(255,255,255,0.04)',
              border: selected === p.name ? 'none' : '1px solid rgba(6,182,212,0.15)',
              color: selected === p.name ? 'white' : '#9ca3af',
            }}
          >
            {p.icon} {p.name}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {platform.sizes.map(size => (
          <div
            key={size.type}
            className="flex items-center justify-between p-4 rounded-xl"
            style={{ background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.12)' }}
          >
            <div>
              <div className="text-white font-bold">{size.type}</div>
              <div className="text-gray-500 text-xs">{isRTL ? 'الأبعاد' : 'Dimensions'}</div>
            </div>
            <div className="text-right">
              <div className="text-cyan-400 font-black font-mono">{size.w} × {size.h}</div>
              <div className="text-gray-500 text-xs">{isRTL ? 'بكسل' : 'px'}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
