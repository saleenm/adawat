import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://adawat-six.vercel.app'),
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
    <html suppressHydrationWarning className={cairo.variable}>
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
        style={{ fontFamily: 'var(--font-cairo), sans-serif' }}
      >
        {children}
      </body>
    </html>
  )
}
