'use client'

import { useEffect, useState } from 'react'
import { Company, Minion } from '@/types'
import apiClient from '@/lib/api-client'

export default function DashboardPage() {
  const [company, setCompany] = useState<Company | null>(null)
  const [minions, setMinions] = useState<Minion[]>([])
  const [stats, setStats] = useState({
    totalMinions: 0,
    activeWork: 0,
    completedTasks: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = async () => {
    try {
      // TODO: Get company from user context
      // const companiesRes = await apiClient.get('/companies')
      // setCompany(companiesRes.data[0])
      // if (companiesRes.data[0]) {
      //   const minionsRes = await apiClient.get(`/minions/${companiesRes.data[0].id}/list`)
      //   setMinions(minionsRes.data)
      // }
      setCompany({
        id: 'demo-1',
        name: 'Demo Company',
        industry: 'Technology',
        status: 'active',
        ownerId: 'user-1',
      })
      setStats({
        totalMinions: 5,
        activeWork: 3,
        completedTasks: 12,
      })
    } catch (error) {
      console.error('Failed to load dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary"></div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-primary">
            {company?.name || 'Dashboard'}
          </h1>
          <p className="text-gray-600 mt-2">{company?.industry} • {company?.status}</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium uppercase">Total Minions</h3>
            <p className="text-4xl font-bold text-primary mt-2">{stats.totalMinions}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium uppercase">Active Work</h3>
            <p className="text-4xl font-bold text-secondary mt-2">{stats.activeWork}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium uppercase">Completed Tasks</h3>
            <p className="text-4xl font-bold text-success mt-2">{stats.completedTasks}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-primary mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <a
                href="/organization"
                className="block px-4 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 text-center font-medium"
              >
                Organization Builder
              </a>
              <a
                href="/minions"
                className="block px-4 py-2 bg-primary text-white rounded-lg hover:bg-gray-800 text-center font-medium"
              >
                Minion Society
              </a>
              <a
                href="/projects"
                className="block px-4 py-2 bg-primary text-white rounded-lg hover:bg-gray-800 text-center font-medium"
              >
                Projects & Goals
              </a>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-primary mb-4">Recent Activity</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center border-b pb-2">
                <span>Work Unit Assigned</span>
                <span className="text-gray-500">2m ago</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span>Task Completed</span>
                <span className="text-gray-500">15m ago</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Memory Created</span>
                <span className="text-gray-500">1h ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
