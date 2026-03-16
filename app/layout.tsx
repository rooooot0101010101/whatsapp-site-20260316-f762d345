import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'a fitness trainer | Website',
  description: 'Generated website for a fitness trainer.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
