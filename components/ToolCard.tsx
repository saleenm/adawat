import Link from 'next/link'
import { ViewTransition } from 'react'
import type { Tool } from '@/lib/tools'
import ToolIcon from './ToolIcon'

/** One line in a list of tools. `shared` lets the icon travel to the tool page. */
export default function ToolCard({ tool, locale, shared = true }: { tool: Tool; locale: string; shared?: boolean }) {
  const lang = locale === 'ar' ? 'ar' : 'en'
  const icon = <span className="tool-icon"><ToolIcon slug={tool.slug} /></span>
  return (
    <Link href={`/${locale}/tools/${tool.slug}`} className="tool-row">
      {shared ? <ViewTransition name={`tool-${tool.slug}`} share="morph" default="none">{icon}</ViewTransition> : icon}
      <span className="min-w-0 flex-1">
        <span className="block font-bold leading-snug">{tool.name[lang]}</span>
        <span className="line-clamp-2 text-sm leading-relaxed text-mute">{tool.description[lang]}</span>
      </span>
    </Link>
  )
}
