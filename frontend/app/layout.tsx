import '@/styles/globals.css'
import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'

export const metadata: Metadata = {
  title: 'THE MINION - Autonomous Company Operating System',
  description: 'Build a company. Hire AI employees. Scale autonomously.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-primary">
        <Navigation />
        {children}
      </body>
    </html>
  )
}
