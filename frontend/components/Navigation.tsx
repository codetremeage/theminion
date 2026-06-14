'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth.store'

export default function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const { token, clearAuth } = useAuthStore()

  const isAuthenticated = !!token
  const isAuthPage = pathname === '/login' || pathname === '/register' || pathname === '/'

  if (!isAuthenticated || isAuthPage) {
    return null
  }

  const handleLogout = () => {
    clearAuth()
    router.push('/')
  }

  const navItems = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/organization', label: 'Organization' },
    { href: '/minions', label: 'Minions' },
    { href: '/projects', label: 'Projects' },
    { href: '/communications', label: 'Communications' },
    { href: '/memory', label: 'Memory' },
  ]

  return (
    <nav className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold">
            THE MINION
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`hover:text-gray-200 transition-colors ${
                  pathname === item.href ? 'text-yellow-300 border-b-2 border-yellow-300' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
