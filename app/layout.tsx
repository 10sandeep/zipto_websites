import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zipto — Smart Ride Booking Made Simple',
  description: 'Affordable, fast, and safe rides at your fingertips. Book a bike, auto, or cab in Bhubaneswar and Cuttack.',
  keywords: ['ride booking','taxi','bike','auto','cab','Bhubaneswar','Zipto'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
