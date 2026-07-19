import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Public paths that don't require authentication
const publicPaths = ['/login', '/register', '/state-resolver', '/api/auth']

// Paths that require authentication but not company setup
const authRequiredPaths = ['/onboarding']

// Paths that require company setup (onboarding complete)
const companyRequiredPaths = [
  '/dashboard',
  '/organization',
  '/projects',
  '/memory',
  '/minions',
  '/communications',
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('auth_token')?.value

  // Allow public paths
  if (publicPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.next()
  }

  // Redirect to login if no token
  if (!token) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // For auth-required paths (like onboarding), allow if authenticated
  if (authRequiredPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.next()
  }

  // For company-required paths, we need to check if user has a company
  // This is handled client-side by the StateResolver, but we can add a basic check
  if (companyRequiredPaths.some(path => pathname.startsWith(path))) {
    // The StateResolver page will handle the actual state resolution
    // We just ensure they're authenticated
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
}