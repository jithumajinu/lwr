import type { Metadata } from 'next'
import Header from '@/src/components/Header'
import Footer from '@/src/components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Jeejan Thankachan & Associates | Law Firm – Kochi, Kerala',
    template: '%s | Jeejan Thankachan & Associates',
  },
  description:
    'Expert legal representation in civil and criminal matters in Kerala. Trusted advocates in Kochi with 879+ cases handled. Free first consultation.',
  keywords: 'lawyer Kochi, civil lawyer Kerala, criminal lawyer Ernakulam, Jeejan Thankachan, legal consultation',
  authors: [{ name: 'Jeejan Thankachan & Associates' }],
  robots: { index: true, follow: true },
  metadataBase: new URL('https://padinjaT.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts – Inter + Playfair Display */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Font Awesome for legacy icon components */}
        <link rel="stylesheet" href="/css/font-awesome.min.css" />
        <link rel="icon" type="image/png" href="/img/favicon.png" />
      </head>
      <body suppressHydrationWarning className="font-sans antialiased bg-white text-slate-900">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}