import { User, Company } from '@/types'
import { useAuthStore } from '@/store/auth.store'
import { apiClient } from '@/lib/api-client'

export type AppState = 
  | 'unauthenticated'
  | 'authenticated_no_company'
  | 'onboarding'
  | 'authenticated_with_company'
  | 'loading'

export type UserState = 
  | 'needs_onboarding'
  | 'needs_company'
  | 'needs_organization'
  | 'needs_minions'
  | 'needs_project'
  | 'ready_for_dashboard'

export interface StateResolution {
  state: AppState
  userState?: UserState
  redirectTo: string
  company?: Company
  user?: User
  companyId?: string
  userId?: string
}

/**
 * Determines the user's current state and where they should be redirected.
 * This is the core logic for the Application State Resolver.
 */
export function resolveUserState(user: User | null, company: Company | null): StateResolution {
  // No user = not authenticated (should not happen if middleware works)
  if (!user) {
    return { state: 'unauthenticated', userState: 'needs_onboarding', redirectTo: '/login' }
  }

  // Check onboarding completion
  if (!user.onboardingCompleted) {
    return { state: 'onboarding', userState: 'needs_onboarding', redirectTo: '/onboarding', user }
  }

  // User has completed onboarding but has no company
  if (!company) {
    return { state: 'authenticated_no_company', userState: 'needs_company', redirectTo: '/onboarding', user }
  }

  // Company exists - check organization structure
  if (!company.orgNodes || company.orgNodes.length === 0) {
    return { state: 'authenticated_with_company', userState: 'needs_organization', redirectTo: '/organization', user, company }
  }

  // Organization exists - check for minions
  if (!company.minions || company.minions.length === 0) {
    return { state: 'authenticated_with_company', userState: 'needs_minions', redirectTo: '/minions', user, company }
  }

  // Minions exist - check for active project
  const activeProject = company.projects?.find(p => p.status === 'active' || p.status === 'in_progress')
  if (!activeProject) {
    return { state: 'authenticated_with_company', userState: 'needs_project', redirectTo: '/projects', user, company }
  }

  // All prerequisites met - ready for dashboard
  return { state: 'authenticated_with_company', userState: 'ready_for_dashboard', redirectTo: '/dashboard', user, company }
}

/**
 * Gets the human-readable label for a user state
 */
export function getStateLabel(state: UserState): string {
  const labels: Record<UserState, string> = {
    needs_onboarding: 'Complete Onboarding',
    needs_company: 'Create Company',
    needs_organization: 'Build Organization',
    needs_minions: 'Hire Minions',
    needs_project: 'Create Project',
    ready_for_dashboard: 'Dashboard',
  }
  return labels[state]
}

/**
 * Gets the step description for the current state
 */
export function getStateDescription(state: UserState): string {
  const descriptions: Record<UserState, string> = {
    needs_onboarding: 'Welcome! Let\'s set up your autonomous company.',
    needs_company: 'Create your company to get started.',
    needs_organization: 'Build your organizational structure with departments and teams.',
    needs_minions: 'Hire AI minions to execute work.',
    needs_project: 'Create your first project and goal.',
    ready_for_dashboard: 'Your company is ready. View the dashboard.',
  }
  return descriptions[state]
}

/**
 * Gets all possible user states in order
 */
export function getAllStates(): UserState[] {
  return [
    'needs_onboarding',
    'needs_company',
    'needs_organization',
    'needs_minions',
    'needs_project',
    'ready_for_dashboard',
  ]
}

/**
 * Gets the order index of a state (for progress tracking)
 */
export function getStateOrder(state: UserState): number {
  const states = getAllStates()
  return states.indexOf(state)
}

/**
 * Gets the step number for display (1-indexed)
 */
export function getStepNumber(state: UserState): number {
  return getStateOrder(state) + 1
}

/**
 * StateResolver class - Singleton that manages application state resolution
 * Handles authentication, onboarding, company selection, and navigation
 */
export class StateResolver {
  private static instance: StateResolver
  private currentState: AppState = 'loading'
  private currentUserState: UserState = 'needs_onboarding'
  private currentCompanyId: string | null = null
  private currentUserId: string | null = null
  private currentCompany: Company | null = null
  private currentUser: User | null = null
  private listeners: Set<(resolution: StateResolution) => void> = new Set()
  private isResolving = false

  private constructor() {}

  static getInstance(): StateResolver {
    if (!StateResolver.instance) {
      StateResolver.instance = new StateResolver()
    }
    return StateResolver.instance
  }

  subscribe(listener: (resolution: StateResolution) => void): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private notify(resolution: StateResolution) {
    this.listeners.forEach(listener => listener(resolution))
  }

  async resolve(): Promise<StateResolution> {
    if (this.isResolving) {
      return this.getCurrentResolution()
    }

    this.isResolving = true

    try {
      const { token, user } = useAuthStore.getState()
      
      if (!token || !user) {
        this.currentState = 'unauthenticated'
        this.currentUserState = 'needs_onboarding'
        this.currentCompanyId = null
        this.currentUserId = null
        this.currentCompany = null
        this.currentUser = null
        const resolution = this.getCurrentResolution()
        this.notify(resolution)
        return resolution
      }

      this.currentUserId = user.id
      this.currentUser = user

      // Check if user has completed onboarding
      const hasCompletedOnboarding = user.onboardingCompleted ?? false
      
      if (!hasCompletedOnboarding) {
        this.currentState = 'onboarding'
        this.currentUserState = 'needs_onboarding'
        this.currentCompanyId = null
        this.currentCompany = null
        const resolution = this.getCurrentResolution()
        this.notify(resolution)
        return resolution
      }

      // User has completed onboarding, check for company
      try {
        const companies = await apiClient.getCompanies()
        
        if (!companies || companies.length === 0) {
          this.currentState = 'authenticated_no_company'
          this.currentUserState = 'needs_company'
          this.currentCompanyId = null
          this.currentCompany = null
          const resolution = this.getCurrentResolution()
          this.notify(resolution)
          return resolution
        }

        // User has at least one company - use the first one as default
        this.currentCompanyId = companies[0].id
        this.currentCompany = companies[0]
        this.currentState = 'authenticated_with_company'
        
        // Determine detailed user state based on company data
        const userStateResolution = resolveUserState(user, companies[0])
        this.currentUserState = userStateResolution.userState || 'ready_for_dashboard'
        
        const resolution = this.getCurrentResolution()
        this.notify(resolution)
        return resolution
      } catch (error) {
        console.error('Failed to fetch companies:', error)
        // If we can't fetch companies, assume no company
        this.currentState = 'authenticated_no_company'
        this.currentUserState = 'needs_company'
        this.currentCompanyId = null
        this.currentCompany = null
        const resolution = this.getCurrentResolution()
        this.notify(resolution)
        return resolution
      }
    } finally {
      this.isResolving = false
    }
  }

  getCurrentResolution(): StateResolution {
    return {
      state: this.currentState,
      userState: this.currentUserState,
      redirectTo: this.getRedirectForState(this.currentState, this.currentUserState),
      company: this.currentCompany || undefined,
      user: this.currentUser || undefined,
      companyId: this.currentCompanyId || undefined,
      userId: this.currentUserId || undefined,
    }
  }

  private getRedirectForState(appState: AppState, userState?: UserState): string {
    // If we have a detailed user state, use its redirect
    if (userState) {
      const userStateRedirects: Record<UserState, string> = {
        needs_onboarding: '/onboarding',
        needs_company: '/onboarding',
        needs_organization: '/organization',
        needs_minions: '/minions',
        needs_project: '/projects',
        ready_for_dashboard: '/dashboard',
      }
      return userStateRedirects[userState]
    }
    
    // Fallback to app state redirects
    switch (appState) {
      case 'unauthenticated':
        return '/login'
      case 'onboarding':
        return '/onboarding'
      case 'authenticated_no_company':
        return '/onboarding'
      case 'authenticated_with_company':
        return '/dashboard'
      default:
        return '/login'
    }
  }

  getCurrentState(): AppState {
    return this.currentState
  }

  getCurrentUserState(): UserState {
    return this.currentUserState
  }

  getCurrentCompanyId(): string | null {
    return this.currentCompanyId
  }

  getCurrentUserId(): string | null {
    return this.currentUserId
  }

  getCurrentCompany(): Company | null {
    return this.currentCompany
  }

  getCurrentUser(): User | null {
    return this.currentUser
  }

  // Call this when user completes onboarding
  async onOnboardingComplete(companyId: string): Promise<StateResolution> {
    const { user } = useAuthStore.getState()
    if (user) {
      // Update user's onboarding status via API
      try {
        // This would be a dedicated endpoint in a real app
        // For now, we just resolve the state
        await apiClient.getCompany(companyId)
      } catch (error) {
        console.error('Failed to update onboarding status:', error)
      }
    }
    return this.resolve()
  }

  // Call this when user creates/selects a company
  async onCompanyChange(companyId: string): Promise<StateResolution> {
    try {
      const company = await apiClient.getCompany(companyId)
      this.currentCompanyId = companyId
      this.currentCompany = company
      this.currentState = 'authenticated_with_company'
      
      const { user } = useAuthStore.getState()
      if (user) {
        const userStateResolution = resolveUserState(user, company)
        this.currentUserState = userStateResolution.userState || 'ready_for_dashboard'
      }
      
      const resolution = this.getCurrentResolution()
      this.notify(resolution)
      return resolution
    } catch (error) {
      console.error('Failed to fetch company:', error)
      return this.getCurrentResolution()
    }
  }

  // Call this on logout
  onLogout(): StateResolution {
    this.currentState = 'unauthenticated'
    this.currentUserState = 'needs_onboarding'
    this.currentCompanyId = null
    this.currentUserId = null
    this.currentCompany = null
    this.currentUser = null
    const resolution = this.getCurrentResolution()
    this.notify(resolution)
    return resolution
  }
}

// Export singleton instance
export const stateResolver = StateResolver.getInstance()