import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Oman.ga – Business Registration, Investment & Real Estate in Oman',
  description:
    'Your trusted partner for business setup, investment advisory, visa services, tender registration, and real estate in the Sultanate of Oman.',
  keywords: 'Oman business setup, invest in Oman, Oman visa, company registration Oman, real estate Oman',
  openGraph: {
    title: 'Oman.ga – Business Registration, Investment & Real Estate in Oman',
    description: 'Your trusted partner for business setup and investment in Oman.',
    url: 'https://oman.ga',
    siteName: 'Oman.ga',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
