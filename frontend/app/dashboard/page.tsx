'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuthStore } from '@/store/auth.store'
import { 
  useCompany, 
  useMinions, 
  useProjects, 
  useWorkUnits,
  useEvents,
  useMemories
} from '@/hooks/use-api'
import { 
  Users, 
  Briefcase, 
  CheckCircle, 
  Activity, 
  Brain, 
  Plus, 
  ArrowRight,
  Building2,
  Target,
  Loader2,
  AlertCircle,
  TrendingUp,
  Clock,
  Zap
} from 'lucide-react'

// Type definitions for API responses
interface Company {
  id: string
  name: string
  industry: string
  description?: string
  ownerId: string
  status: string
}

interface Minion {
  id: string
  companyId: string
  name: string
  position?: string
  status: 'idle' | 'working' | 'reviewing' | 'blocked' | 'offline'
  reputation: number
}

interface Project {
  id: string
  companyId: string
  name: string
  description?: string
  goal?: string
  status: string
}

interface WorkUnit {
  id: string
  projectId: string
  title: string
  description?: string
  status: string
  assigneeId?: string
  createdAt: string
  updatedAt: string
}

interface Event {
  id: string
  companyId: string
  type: string
  description?: string
  timestamp: string
  metadata?: Record<string, unknown>
}

interface Memory {
  id: string
  companyId: string
  minionId: string
  content: string
  type: string
  tags?: string[]
  createdAt: string
}

interface ActivityItem {
  id: string
  description: string
  time: string
  type: string
}

// Skeleton loader components
function StatCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow p-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
          <div className="h-8 w-24 bg-gray-200 rounded"></div>
        </div>
        <div className="h-12 w-12 bg-gray-200 rounded-lg"></div>
      </div>
    </div>
  )
}

function QuickActionsSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow p-6 animate-pulse">
      <div className="h-6 w-32 bg-gray-200 rounded mb-4"></div>
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-gray-200 rounded-lg"></div>
        ))}
      </div>
    </div>
  )
}

function ActivitySkeleton() {
  return (
    <div className="bg-white rounded-lg shadow p-6 animate-pulse">
      <div className="h-6 w-32 bg-gray-200 rounded mb-4"></div>
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-8 bg-gray-200 rounded"></div>
        ))}
      </div>
    </div>
  )
}

function MemorySkeleton() {
  return (
    <div className="bg-white rounded-lg shadow p-6 animate-pulse">
      <div className="h-6 w-32 bg-gray-200 rounded mb-4"></div>
      <div className="space-y-2">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
        ))}
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { companyId } = useAuthStore()
  const [error, setError] = useState<string | null>(null)
  
  // Fetch live data
  const { data: company, isLoading: companyLoading, error: companyError, refetch: refetchCompany } = useCompany(companyId || '')
  const { data: minions, isLoading: minionsLoading, error: minionsError } = useMinions(companyId || '')
  const { data: projects, isLoading: projectsLoading, error: projectsError } = useProjects(companyId || '')
  const { data: events, isLoading: eventsLoading, error: eventsError } = useEvents(companyId || '', { limit: 10 })
  const { data: memories, isLoading: memoriesLoading, error: memoriesError } = useMemories(companyId || '', { limit: 5 })
  
  // Fetch work units for all projects to compute completed tasks
  const [workUnits, setWorkUnits] = useState<WorkUnit[]>([])
  const [workUnitsLoading, setWorkUnitsLoading] = useState(true)

  useEffect(() => {
    if (projects && projects.length > 0) {
      setWorkUnitsLoading(true)
      // Fetch work units for each project
      const fetchWorkUnits = async () => {
        try {
          const allWorkUnits: WorkUnit[] = []
          for (const project of projects) {
            const { useWorkUnits } = await import('@/hooks/use-api')
            // We'll use a direct API call since we can't use hooks conditionally
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/projects/${project.id}/work-units`, {
              headers: {
                'Authorization': `Bearer ${useAuthStore.getState().token}`,
                'Content-Type': 'application/json'
              }
            })
            if (response.ok) {
              const data = await response.json()
              allWorkUnits.push(...data)
            }
          }
          setWorkUnits(allWorkUnits)
        } catch (err) {
          console.error('Failed to fetch work units:', err)
        } finally {
          setWorkUnitsLoading(false)
        }
      }
      fetchWorkUnits()
    } else {
      setWorkUnitsLoading(false)
    }
  }, [projects])

  // Compute stats from live data
  const totalMinions = minions?.length || 0
  const activeMinions = minions?.filter((m: Minion) => m.status === 'working').length || 0
  const idleMinions = minions?.filter((m: Minion) => m.status === 'idle').length || 0
  const activeProjects = projects?.filter((p: Project) => p.status === 'active' || p.status === 'in_progress').length || 0
  const completedWorkUnits = workUnits.filter((w: WorkUnit) => w.status === 'completed' || w.status === 'done').length
  const inProgressWorkUnits = workUnits.filter((w: WorkUnit) => w.status === 'in_progress' || w.status === 'working').length
  
  // Get recent activity from events
  const recentActivity: ActivityItem[] = events?.slice(0, 5).map((event: Event) => ({
    id: event.id,
    description: event.description || event.type,
    time: new Date(event.timestamp).toLocaleTimeString(),
    type: event.type
  })) || []

  const isLoading = companyLoading || minionsLoading || projectsLoading || eventsLoading || memoriesLoading || workUnitsLoading
  const hasError = companyError || minionsError || projectsError || eventsError || memoriesError

  if (hasError) {
    setError('Failed to load dashboard data. Please try again.')
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 w-64 bg-gray-200 rounded mt-2 animate-pulse"></div>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <QuickActionsSkeleton />
            <ActivitySkeleton />
          </div>
          <MemorySkeleton />
        </div>
      </main>
    )
  }

  if (!company) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center px-4">
          <Building2 className="h-16 w-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Company Found</h2>
          <p className="text-gray-500 mb-6">Please complete onboarding to create your company.</p>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            <Plus className="h-5 w-5" />
            Create Company
          </Link>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center px-4">
          <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Failed to Load Dashboard</h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <button
            onClick={() => {
              refetchCompany()
              window.location.reload()
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            <Loader2 className="h-5 w-5" />
            Retry
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">
                {company.name}
              </h1>
              <p className="text-gray-600 mt-2">{company.industry} • {company.status}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Live
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-medium uppercase">Total Minions</h3>
                <p className="text-4xl font-bold text-primary mt-2">{totalMinions}</p>
                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                  <Zap className="h-3 w-3" /> {activeMinions} working • {idleMinions} idle
                </p>
              </div>
              <div className="bg-primary/10 p-4 rounded-lg">
                <Users className="h-8 w-8 text-primary" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-medium uppercase">Active Projects</h3>
                <p className="text-4xl font-bold text-secondary mt-2">{activeProjects}</p>
                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> {projects?.length || 0} total projects
                </p>
              </div>
              <div className="bg-secondary/10 p-4 rounded-lg">
                <Briefcase className="h-8 w-8 text-secondary" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-medium uppercase">Completed Tasks</h3>
                <p className="text-4xl font-bold text-success mt-2">{completedWorkUnits}</p>
                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {inProgressWorkUnits} in progress
                </p>
              </div>
              <div className="bg-success/10 p-4 rounded-lg">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm font-medium uppercase">Total Memories</h3>
                <p className="text-4xl font-bold text-purple-600 mt-2">{memories?.length || 0}</p>
                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                  <Brain className="h-3 w-3" /> Company knowledge base
                </p>
              </div>
              <div className="bg-purple-100 p-4 rounded-lg">
                <Brain className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
              <Target className="h-5 w-5" />
              Quick Actions
            </h2>
            <div className="space-y-3">
              <Link
                href="/organization"
                className="block px-4 py-3 bg-secondary text-white rounded-lg hover:bg-blue-700 text-center font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Building2 className="h-5 w-5" />
                Organization Builder
              </Link>
              <Link
                href="/minions"
                className="block px-4 py-3 bg-primary text-white rounded-lg hover:bg-gray-800 text-center font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Users className="h-5 w-5" />
                Minion Society
              </Link>
              <Link
                href="/projects"
                className="block px-4 py-3 bg-primary text-white rounded-lg hover:bg-gray-800 text-center font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Briefcase className="h-5 w-5" />
                Projects & Goals
              </Link>
              <Link
                href="/memory"
                className="block px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-center font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Brain className="h-5 w-5" />
                Memory Palace
              </Link>
              <Link
                href="/communications"
                className="block px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 text-center font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Activity className="h-5 w-5" />
                Communications
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Activity
              </h2>
            </div>
            <div className="space-y-3">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity) => (
                  <div key={activity.id} className="flex justify-between items-center border-b pb-2 last:border-0 hover:bg-gray-50 rounded px-2 py-1 transition-colors">
                    <span className="text-sm text-gray-700">{activity.description}</span>
                    <span className="text-sm text-gray-500">{activity.time}</span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="font-medium">No recent activity</p>
                  <p className="text-sm">Activity will appear here as your minions work</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Company Memory Preview */}
        {memories && memories.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Recent Memories
              </h2>
            </div>
            <div className="space-y-2">
              {memories.slice(0, 3).map((memory: Memory) => (
                <div key={memory.id} className="p-3 bg-gray-50 rounded-lg border hover:border-gray-200 transition-colors">
                  <p className="text-sm text-gray-700 line-clamp-2">{memory.content}</p>
                  <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                    <span>Type: {memory.type}</span>
                    <span>•</span>
                    <span>{new Date(memory.createdAt).toLocaleDateString()}</span>
                  </p>
                </div>
              ))}
              <Link
                href="/memory"
                className="text-sm text-secondary hover:underline inline-flex items-center gap-1 mt-2"
              >
                View all memories <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}

        {/* Minion Status Overview */}
        {minions && minions.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
              <Users className="h-5 w-5" />
              Minion Status Overview
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { label: 'Working', count: activeMinions, color: 'bg-blue-500', icon: Zap },
                { label: 'Idle', count: idleMinions, color: 'bg-gray-400', icon: Users },
                { label: 'Reviewing', count: minions.filter((m: Minion) => m.status === 'reviewing').length, color: 'bg-yellow-500', icon: Activity },
                { label: 'Blocked', count: minions.filter((m: Minion) => m.status === 'blocked').length, color: 'bg-red-500', icon: AlertCircle },
                { label: 'Offline', count: minions.filter((m: Minion) => m.status === 'offline').length, color: 'bg-gray-300', icon: Clock },
              ].map((status) => (
                <div key={status.label} className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className={`w-10 h-10 rounded-full ${status.color} flex items-center justify-center mx-auto mb-2`}>
                    <status.icon className="h-5 w-5 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{status.count}</p>
                  <p className="text-xs text-gray-500">{status.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
