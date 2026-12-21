import { SITE_URL } from '@/lib/site'
import type { Metadata } from 'next'
import '@fontsource-variable/cairo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'أدوات — أكثر من 40 أداة مجانية', template: '%s | أدوات' },
  description: 'موقع أدوات مجانية — حاسبات، محولات، ومولدات تساعدك في مهامك اليومية',
  robots: { index: true, follow: true },
  verification: { google: 'sDzwcgIdvyo9Ro2QYcV3kh9TPr3Uh3zGiVftTAxKQmY' },
  manifest: '/manifest.json',
  openGraph: {
    siteName: 'أدوات',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4272698055490735"
          crossOrigin="anonymous"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#02040f] text-gray-100 antialiased min-h-screen"
        style={{ fontFamily: "'Cairo Variable', sans-serif" }}
      >
        {children}
      </body>
    </html>
  )
}
