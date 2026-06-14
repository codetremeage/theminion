'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuthStore } from '@/store/auth.store'
import { useRouter } from 'next/navigation'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const { token, clearAuth } = useAuthStore()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    clearAuth()
    router.push('/')
  }

  const isAuthenticated = !!token

  if (!isAuthenticated) {
    return children
  }

  return (
    <html lang="en">
      <body className="bg-white text-primary">
        {/* Navigation */}
        <nav className="bg-primary text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/dashboard" className="text-2xl font-bold">
              THE MINION
            </Link>
            <div className="hidden md:flex gap-6">
              <Link href="/dashboard" className="hover:text-gray-200">
                Dashboard
              </Link>
              <Link href="/organization" className="hover:text-gray-200">
                Organization
              </Link>
              <Link href="/minions" className="hover:text-gray-200">
                Minions
              </Link>
              <Link href="/projects" className="hover:text-gray-200">
                Projects
              </Link>
              <Link href="/communications" className="hover:text-gray-200">
                Communications
              </Link>
              <Link href="/memory" className="hover:text-gray-200">
                Memory
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </nav>

        {/* Content */}
        {children}
      </body>
    </html>
  )
}
