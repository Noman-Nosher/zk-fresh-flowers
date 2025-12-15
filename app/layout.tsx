import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import siteConfig from '@/content/site-config.json'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: siteConfig.seo.defaultTitle,
    template: `%s | ${siteConfig.company.name}`,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: siteConfig.seo.defaultKeywords.split(', '),
  authors: [{ name: siteConfig.company.name }],
  creator: siteConfig.company.name,
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://zkfreshflowers.com',
    siteName: siteConfig.company.name,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1563241522-2e2e0d0e8b8b?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'ZK Fresh Flowers - Fresh Flower Delivery Toronto',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: ['https://images.unsplash.com/photo-1563241522-2e2e0d0e8b8b?w=1200&h=630&fit=crop'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add Google Search Console verification code here when available
    // google: 'your-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics - Add your tracking ID in .env */}
        {process.env.NEXT_PUBLIC_GA_TRACKING_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_TRACKING_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_TRACKING_ID}');
                `,
              }}
            />
          </>
        )}
        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': process.env.NEXT_PUBLIC_SITE_URL || 'https://zkfreshflowers.com',
              name: siteConfig.company.name,
              legalName: siteConfig.company.legalName,
              image: 'https://images.unsplash.com/photo-1563241522-2e2e0d0e8b8b?w=1200&h=630&fit=crop',
              url: process.env.NEXT_PUBLIC_SITE_URL || 'https://zkfreshflowers.com',
              telephone: siteConfig.contact.phone,
              email: siteConfig.contact.email,
              address: {
                '@type': 'PostalAddress',
                streetAddress: siteConfig.company.address.street,
                addressLocality: siteConfig.company.address.city,
                addressRegion: siteConfig.company.address.province,
                postalCode: siteConfig.company.address.postalCode,
                addressCountry: siteConfig.company.address.country,
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: '43.7315',
                longitude: '-79.2620',
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '09:00',
                  closes: '18:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: 'Saturday',
                  opens: '09:00',
                  closes: '17:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: 'Sunday',
                  opens: '10:00',
                  closes: '16:00',
                },
              ],
              priceRange: '$$',
              areaServed: {
                '@type': 'City',
                name: 'Toronto',
              },
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

