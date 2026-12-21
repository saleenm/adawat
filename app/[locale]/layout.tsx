import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const SUPPORTED = ['ar', 'en']

interface Props {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  return SUPPORTED.map(locale => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!SUPPORTED.includes(locale)) notFound()
  setRequestLocale(locale)
  const messages = await getMessages()
  const isRTL = locale === 'ar'
  return (
    <NextIntlClientProvider messages={messages}>
      <div
        lang={locale}
        dir={isRTL ? 'rtl' : 'ltr'}
        className="flex flex-col min-h-screen"
      >
        <Header locale={locale} />
        <main id="main" className="flex-1">{children}</main>
        <Footer locale={locale} />
      </div>
    </NextIntlClientProvider>
  )
}
