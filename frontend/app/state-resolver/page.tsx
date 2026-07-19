'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useStateResolver } from '@/hooks/useStateResolver'
import { 
  getStateLabel, 
  getStateDescription, 
  getAllStates, 
  getStateOrder,
  getStepNumber,
  UserState 
} from '@/lib/state-resolver'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, CheckCircle, ArrowRight, Building2, Users, Target, LayoutDashboard } from 'lucide-react'
import { cn } from '@/lib/utils'

const stateIcons = {
  needs_onboarding: Users,
  needs_company: Building2,
  needs_organization: Users,
  needs_minions: Users,
  needs_project: Target,
  ready_for_dashboard: LayoutDashboard,
}

const stateColors = {
  needs_onboarding: 'bg-blue-500',
  needs_company: 'bg-indigo-500',
  needs_organization: 'bg-purple-500',
  needs_minions: 'bg-pink-500',
  needs_project: 'bg-orange-500',
  ready_for_dashboard: 'bg-green-500',
}

export default function StateResolverPage() {
  const router = useRouter()
  const { resolution, isLoading, redirectTo, userState } = useStateResolver()

  useEffect(() => {
    if (!isLoading && resolution) {
      // If we're already on the correct page, don't redirect
      const currentPath = window.location.pathname
      if (currentPath !== redirectTo) {
        router.push(redirectTo)
      }
    }
  }, [isLoading, resolution, redirectTo, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900">Resolving your company state...</h2>
          <p className="text-gray-500 mt-2">Checking onboarding, company, organization, minions, and projects</p>
        </div>
      </div>
    )
  }

  if (!resolution) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900">Loading...</h2>
        </div>
      </div>
    )
  }

  const Icon = userState ? stateIcons[userState] : Users
  const colorClass = userState ? stateColors[userState] : 'bg-gray-500'

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        {/* State Indicator Card */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className={cn('w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4', colorClass)}>
                <Icon className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {userState === 'ready_for_dashboard' ? 'Welcome back!' : 'Setup Required'}
              </h1>
              <p className="text-gray-500 mb-6">
                {userState === 'ready_for_dashboard' 
                  ? 'Your autonomous company is ready.' 
                  : 'Let\'s get your company ready for autonomous operation.'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Current Step */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className={cn('w-10 h-10 rounded-full flex items-center justify-center', colorClass)}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{userState ? getStateLabel(userState) : 'Loading...'}</p>
                  <p className="text-sm text-gray-500">{userState ? getStateDescription(userState) : 'Resolving state...'}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Steps */}
        <Card>
          <CardContent className="pt-6 pb-6">
            <div className="space-y-3">
              {getAllStates().map((s, index) => {
                const isCurrent = userState && s === userState
                const isComplete = userState && getStateOrder(s) < getStateOrder(userState)
                return (
                  <div key={s} className="flex items-center gap-3">
                    <div className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0',
                      isComplete ? 'bg-green-500 text-white' : 
                      isCurrent ? `${colorClass} text-white` : 'bg-gray-200 text-gray-500'
                    )}>
                      {isComplete ? <CheckCircle className="h-5 w-5" /> : getStepNumber(s)}
                    </div>
                    <div className="flex-1">
                      <p className={cn('text-sm font-medium', isCurrent ? 'text-gray-900' : 'text-gray-500')}>
                        {getStateLabel(s)}
                      </p>
                      <p className="text-xs text-gray-400">{getStateDescription(s)}</p>
                    </div>
                    {isCurrent && (
                      <ArrowRight className={cn('h-5 w-5', colorClass)} />
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Action Button */}
        <div className="mt-6 text-center">
          <Button 
            size="lg" 
            className={cn('w-full', colorClass.replace('bg-', 'bg-').replace('500', '600'))}
            onClick={() => router.push(redirectTo)}
            disabled={userState === 'ready_for_dashboard'}
          >
            {userState === 'ready_for_dashboard' 
              ? 'Go to Dashboard' 
              : userState 
                ? `Continue to ${getStateLabel(userState)}`
                : 'Continue'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Company Info */}
        {resolution.company && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-lg">Current Company</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium">{resolution.company.name}</p>
              <p className="text-sm text-gray-500">{resolution.company.industry || 'No industry set'}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}