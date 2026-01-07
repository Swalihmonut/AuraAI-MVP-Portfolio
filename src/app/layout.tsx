import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Peregrine Tech Lab | The Future of AI in Education',
  description: 'Peregrine Tech Lab - The Future of AI in Education. Showcasing innovative AI tools for education at the MES Innovation Expo.',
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

