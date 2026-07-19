'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { stateResolver, StateResolution, AppState, UserState } from '@/lib/state-resolver'

export function useStateResolver() {
  const router = useRouter()
  const pathname = usePathname()
  const [resolution, setResolution] = useState<StateResolution>(stateResolver.getCurrentResolution())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initial resolution
    const initialResolution = stateResolver.getCurrentResolution()
    setResolution(initialResolution)
    setIsLoading(false)

    // Subscribe to state changes
    const unsubscribe = stateResolver.subscribe((newResolution) => {
      setResolution(newResolution)
      
      // Auto-redirect if not on the correct page
      const expectedPath = newResolution.redirectTo
      if (pathname !== expectedPath && !pathname.startsWith('/api')) {
        router.push(expectedPath)
      }
    })

    return unsubscribe
  }, [router, pathname])

  const resolve = useCallback(async () => {
    setIsLoading(true)
    const result = await stateResolver.resolve()
    setIsLoading(false)
    return result
  }, [])

  const onOnboardingComplete = useCallback(async (companyId: string) => {
    setIsLoading(true)
    const result = await stateResolver.onOnboardingComplete(companyId)
    setIsLoading(false)
    return result
  }, [])

  const onCompanyChange = useCallback(async (companyId: string) => {
    setIsLoading(true)
    const result = await stateResolver.onCompanyChange(companyId)
    setIsLoading(false)
    return result
  }, [])

  const onLogout = useCallback(() => {
    stateResolver.onLogout()
    router.push('/login')
  }, [router])

  return {
    resolution,
    isLoading,
    resolve,
    onOnboardingComplete,
    onCompanyChange,
    onLogout,
    // Convenience getters
    appState: resolution.state,
    userState: resolution.userState,
    redirectTo: resolution.redirectTo,
    company: resolution.company,
    user: resolution.user,
    companyId: resolution.companyId,
    userId: resolution.userId,
  }
}

/**
 * Hook for pages that need to check if they should be accessible
 * Redirects automatically if user is in wrong state
 */
export function useRequireState(allowedStates: UserState[]) {
  const { userState, isLoading, redirectTo } = useStateResolver()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && userState && !allowedStates.includes(userState)) {
      router.push(redirectTo)
    }
  }, [userState, isLoading, allowedStates, redirectTo, router])

  return { userState, isLoading, allowed: userState ? allowedStates.includes(userState) : false }
}

/**
 * Hook for the State Resolver page itself
 * Handles the initial resolution and displays loading state
 */
export function useStateResolverPage() {
  const { resolution, isLoading, resolve } = useStateResolver()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      // If we have a resolution and we're not on the redirect page, navigate
      if (resolution.redirectTo && resolution.redirectTo !== '/state-resolver') {
        router.push(resolution.redirectTo)
      }
    }
  }, [resolution, isLoading, router])

  return { resolution, isLoading, resolve }
}