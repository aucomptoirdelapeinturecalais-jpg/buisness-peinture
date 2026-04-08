import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Business Peinture Pro',
  description: 'Prototype CRM commercial pour Au Comptoir de la Peinture',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
