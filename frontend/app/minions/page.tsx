'use client'

import { useState } from 'react'
import { Minion } from '@/types'
import { useAuthStore } from '@/store/auth.store'
import { useMinions, useHireMinion } from '@/hooks/use-api'

export default function MinionsPage() {
  const { companyId } = useAuthStore()
  const { data: minions = [], isLoading, error, refetch } = useMinions(companyId || '')
  const hireMinionMutation = useHireMinion()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', positionId: '' })

  const handleAddMinion = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !companyId) return

    try {
      await hireMinionMutation.mutate({
        companyId,
        data: {
          name: formData.name,
          positionId: formData.positionId || undefined,
        },
      })
      setFormData({ name: '', positionId: '' })
      setShowForm(false)
      refetch()
    } catch (error) {
      console.error('Failed to hire minion:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'working':
        return 'bg-blue-100 text-blue-800'
      case 'idle':
        return 'bg-gray-100 text-gray-800'
      case 'reviewing':
        return 'bg-yellow-100 text-yellow-800'
      case 'offline':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load minions</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-primary">Minion Society</h1>
            <p className="text-gray-600 mt-2">Manage your AI workforce</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Add Minion
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {showForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">Create New Minion</h2>
            <form onSubmit={handleAddMinion} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minion Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Position ID (Optional)
                </label>
                <input
                  type="text"
                  value={formData.positionId}
                  onChange={(e) => setFormData({ ...formData, positionId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
                  placeholder="e.g., pos-1"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={hireMinionMutation.isLoading}
                  className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {hireMinionMutation.isLoading ? 'Creating...' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Minions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {minions.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 mb-4">No minions hired yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700"
              >
                Hire Your First Minion
              </button>
            </div>
          ) : (
            minions.map((minion: Minion) => (
              <div key={minion.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-primary">{minion.name}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(minion.status || 'idle')}`}>
                      {minion.status || 'idle'}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{minion.positionId || 'Unassigned'}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Reputation</span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-success h-2 rounded-full"
                        style={{ width: `${(minion.reputation || 0) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <a
                    href={`/minions/${minion.id}`}
                    className="mt-4 block w-full text-center px-4 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    View Details
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  )
}
