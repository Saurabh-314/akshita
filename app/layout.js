import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata = {
  title: 'Anantum Gateway Resorts – Luxury Wedding Destination in Uttarakhand',
  description: 'Anantum Gateway Resorts offers luxury indoor and outdoor venues for weddings, receptions, and events in Uttarakhand. Book your dream destination wedding today!',
  keywords: 'wedding resort, luxury wedding venue, destination wedding, Uttarakhand wedding, indoor banquet, outdoor lawn, poolside wedding',
  authors: [{ name: 'Anantum Gateway Resorts' }],
  openGraph: {
    title: 'Anantum Gateway Resorts – Luxury Wedding Destination in Uttarakhand',
    description: 'Anantum Gateway Resorts offers luxury indoor and outdoor venues for weddings, receptions, and events in Uttarakhand. Book your dream destination wedding today!',
    url: 'https://www.anantumresorts.com',
    siteName: 'Anantum Gateway Resorts',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Anantum Gateway Resorts - Luxury Wedding Destination',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anantum Gateway Resorts – Luxury Wedding Destination in Uttarakhand',
    description: 'Anantum Gateway Resorts offers luxury indoor and outdoor venues for weddings, receptions, and events in Uttarakhand. Book your dream destination wedding today!',
    images: ['/og-image.jpg'],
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
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://www.anantumresorts.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Resort",
              "name": "Anantum Gateway Resorts",
              "description": "Luxury wedding destination resort in Uttarakhand offering indoor and outdoor venues for weddings, receptions, and events.",
              "url": "https://www.anantumresorts.com",
              "logo": "https://www.anantumresorts.com/logo.png",
              "image": "https://www.anantumresorts.com/og-image.jpg",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Villa Malpur-kogi",
                "addressLocality": "Ramnagar",
                "addressRegion": "Uttarakhand",
                "postalCode": "244715",
                "addressCountry": "IN"
              },
              "telephone": "+91-7253000984",
              "email": "events@anantumgatewayresorts.com",
              "sameAs": [
                "https://www.facebook.com/anantumresorts",
                "https://www.instagram.com/anantumresorts"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Wedding Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Indoor Banquet Hall"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Outdoor Lawn Wedding"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Poolside Wedding"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Destination Wedding"
                    }
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}