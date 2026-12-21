'use client'
import { useEffect } from 'react'
import { rememberTool } from './SearchDialog'

/** Keeps the last tools at the top of the search box, on this device only. */
export default function RememberTool({ slug }: { slug: string }) {
  useEffect(() => rememberTool(slug), [slug])
  return null
}
