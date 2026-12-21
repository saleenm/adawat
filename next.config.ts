import { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
const withNextIntl = createNextIntlPlugin('./i18n/request.ts')
const config: NextConfig = {
  // Fully static site: served by Cloudflare as static assets
  output: 'export',
  images: { unoptimized: true },
}
export default withNextIntl(config)
