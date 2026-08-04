import Link from 'next/link'
import type { Tool } from '@/lib/tools'

export default function ToolCard({ tool, locale }: { tool: Tool; locale: string }) {
  const isRTL = locale === 'ar'
  const name = isRTL ? tool.name.ar : tool.name.en
  const description = isRTL ? tool.description.ar : tool.description.en

  return (
    <Link
      href={`/${locale}/tools/${tool.slug}`}
      className="group relative flex flex-col p-5 rounded-2xl transition-all duration-300 glass glass-hover"
      style={{ minHeight: 140 }}
    >
      {/* Badges */}
      <div className="absolute top-3 end-3 flex gap-1.5">
        {tool.popular && (
          <span
            className="text-[10px] px-2 py-0.5 rounded-full font-bold"
            style={{
              background: 'rgba(6,182,212,0.15)',
              color: '#06b6d4',
              border: '1px solid rgba(6,182,212,0.3)',
            }}
          >
            {isRTL ? 'شائع' : 'Popular'}
          </span>
        )}
        {tool.isNew && (
          <span
            className="text-[10px] px-2 py-0.5 rounded-full font-bold"
            style={{
              background: 'rgba(59,130,246,0.15)',
              color: '#93c5fd',
              border: '1px solid rgba(59,130,246,0.3)',
            }}
          >
            {isRTL ? 'جديد' : 'New'}
          </span>
        )}
      </div>

      {/* Icon */}
      <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">
        {tool.icon}
      </div>

      {/* Name */}
      <h3 className="font-bold text-white text-sm mb-1.5 leading-snug">{name}</h3>

      {/* Description */}
      <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{description}</p>

      {/* Arrow */}
      <div className="absolute bottom-4 start-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <svg
          width="16"
          height="16"
          fill="none"
          stroke="#06b6d4"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d={isRTL ? 'M19 12H5M12 19l-7-7 7-7' : 'M5 12h14M12 5l7 7-7 7'} />
        </svg>
      </div>
    </Link>
  )
}
