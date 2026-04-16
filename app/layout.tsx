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

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.brand.name,
  url: site.seo.url,
  email: site.ctaSection.email,
  description: site.seo.description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Frankfurt am Main',
    addressCountry: 'DE',
  },
  areaServed: [
    { '@type': 'Country', name: 'Deutschland' },
    { '@type': 'Country', name: 'Bosna i Hercegovina' },
    { '@type': 'Country', name: 'Italia' },
    { '@type': 'Country', name: 'United States' },
  ],
  knowsAbout: [
    'AI Consulting',
    'Business Process Automation',
    'Data Analytics',
    'AI Integration',
    'Machine Learning',
    'Web Scraping',
    'Business Intelligence',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'AI Konsalting Usluge',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Automatizacija poslovnih procesa',
          description:
            'Automatizacija repetitivnih ručnih procesa — praćenje cijena, izvještaji, prikupljanje podataka.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI integracije',
          description:
            'Uvođenje AI rješenja za odgovaranje na upite, pretragu dokumenata i obradu podataka.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Analitika i izvještavanje',
          description:
            'Dashboardi i analize koji pretvaraju sirove podatke u poslovne odluke.',
        },
      },
    ],
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: site.faqSection.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.brand.name,
  url: site.seo.url,
  description: site.seo.description,
  inLanguage: 'bs',
  publisher: {
    '@type': 'Organization',
    name: site.brand.name,
    url: site.seo.url,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={site.lang} suppressHydrationWarning>
      <head>
        <meta name="geo.region" content="DE-HE" />
        <meta name="geo.placename" content="Frankfurt am Main" />
        <meta name="geo.position" content="50.1109;8.6821" />
        <meta name="ICBM" content="50.1109, 8.6821" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      {/* Grammarly i druge ekstenzije dodaju atribute na body — bez ovoga React prijavljuje hydration mismatch */}
      <body className={`${syne.variable} ${dmSans.variable}`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
