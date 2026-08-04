import createMiddleware from 'next-intl/middleware'
import type { NextRequest } from 'next/server'

const handle = createMiddleware({
  locales: ['ar', 'en'],
  defaultLocale: 'ar',
})

export function proxy(request: NextRequest) {
  return handle(request)
}

export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] }
