import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import { site } from '@/lib/site-config'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-dm',
  display: 'swap',
})

const baseUrl = site.seo.url.replace(/\/$/, '')

export const metadata: Metadata = {
  title: {
    default: `${site.brand.name} — ${site.brand.tagline}`,
    template: `%s · ${site.brand.name}`,
  },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description: site.seo.description,
    url: baseUrl,
    siteName: site.brand.name,
    locale: site.locale,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.brand.name} — ${site.brand.tagline}`,
    description: site.seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.brand.name,
  url: site.seo.url,
  email: site.ctaSection.email,
  description: site.seo.description,
  areaServed: ['DE', 'BA', 'IT', 'US'],
  knowsAbout: ['AI consulting', 'Business process automation', 'Data analytics', 'AI integration'],
  location: [
    { '@type': 'Place', name: 'Frankfurt, Deutschland' },
    { '@type': 'Place', name: 'Sarajevo, Bosna i Hercegovina' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={site.lang} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      {/* Grammarly i druge ekstenzije dodaju atribute na body — bez ovoga React prijavljuje hydration mismatch */}
      <body className={`${syne.variable} ${dmSans.variable}`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
