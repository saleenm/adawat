import { getRequestConfig } from 'next-intl/server'

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale
  if (!locale || !['ar', 'en'].includes(locale)) locale = 'ar'
  const messages = (await import(`../messages/${locale}.json`)).default
  return { locale, messages }
})
