import Link from 'next/link'
import type { Tool } from '@/lib/tools'

const ICON_COLORS: Record<string, { from: string; to: string }> = {
  finance: { from: '#f59e0b', to: '#ef4444' },
  health: { from: '#10b981', to: '#06b6d4' },
  islamic: { from: '#8b5cf6', to: '#6366f1' },
  conversion: { from: '#06b6d4', to: '#3b82f6' },
  text: { from: '#f472b6', to: '#a78bfa' },
  general: { from: '#06b6d4', to: '#3b82f6' },
  design: { from: '#ec4899', to: '#8b5cf6' },
  math: { from: '#14b8a6', to: '#06b6d4' },
}

export default function ToolCard({ tool, locale }: { tool: Tool; locale: string }) {
  const isRTL = locale === 'ar'
  const name = isRTL ? tool.name.ar : tool.name.en
  const description = isRTL ? tool.description.ar : tool.description.en
  const colors = ICON_COLORS[tool.category] ?? { from: '#06b6d4', to: '#3b82f6' }

  return (
    <Link
      href={`/${locale}/tools/${tool.slug}`}
      className="group relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.06)',
        minHeight: 200,
      }}
    >
      {/* Hover gradient border effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${colors.from}14, ${colors.to}0a)`,
          borderRadius: 'inherit',
        }}
      />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: `inset 0 0 0 1px ${colors.from}40, 0 12px 40px ${colors.from}18`,
          borderRadius: 'inherit',
        }}
      />

      <div className="relative p-6 flex flex-col h-full">
        {/* Badges */}
        <div className="absolute top-4 end-4 flex gap-1.5">
          {tool.popular && (
            <span
              className="text-[10px] px-2 py-0.5 rounded-full font-bold"
              style={{ background: 'rgba(6,182,212,0.12)', color: '#22d3ee', border: '1px solid rgba(6,182,212,0.25)' }}
            >
              {isRTL ? 'شائع' : 'Hot'}
            </span>
          )}
          {tool.isNew && (
            <span
              className="text-[10px] px-2 py-0.5 rounded-full font-bold"
              style={{ background: 'rgba(139,92,246,0.12)', color: '#c4b5fd', border: '1px solid rgba(139,92,246,0.25)' }}
            >
              {isRTL ? 'جديد' : 'New'}
            </span>
          )}
        </div>

        {/* Icon */}
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5 transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${colors.from}28, ${colors.to}1a)`,
            border: `1px solid ${colors.from}35`,
            boxShadow: `0 4px 20px ${colors.from}18`,
          }}
        >
          {tool.icon}
        </div>

        {/* Name */}
        <h3
          className="font-black text-base mb-2 leading-snug"
          style={{ color: '#f1f5f9' }}
        >
          {name}
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed line-clamp-2 flex-1" style={{ color: 'rgba(148,163,184,0.7)' }}>
          {description}
        </p>

        {/* CTA */}
        <div
          className="flex items-center gap-1.5 mt-4 text-xs font-bold opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0"
          style={{ color: colors.from }}
        >
          <span>{isRTL ? 'جرّب الآن' : 'Try now'}</span>
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d={isRTL ? 'M19 12H5M12 5l-7 7 7 7' : 'M5 12h14M12 5l7 7-7 7'} />
          </svg>
        </div>
      </div>
    </Link>
  )
}
