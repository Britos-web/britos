import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  title: 'Britos - Pure Joy, Crafted with Science',
  description: "Good things shouldn't come with a bad feeling. Heart-healthy chips crafted from Jalgaon's Banana Belt with organic seasonings and eco-responsibility. Born in Jalgaon. Built for the world.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="js">
      <body className={`${inter.variable} font-body antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

