'use client'

import { useEffect, useState } from 'react'
import { Company, Minion } from '@/types'
import apiClient from '@/lib/api-client'

export default function MinionsPage() {
  const [minions, setMinions] = useState<Minion[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '' })

  useEffect(() => {
    loadMinions()
  }, [])

  const loadMinions = async () => {
    try {
      // Mock data for demo
      setMinions([
        {
          id: '1',
          companyId: 'demo-1',
          name: 'Alex Chen',
          position: 'Software Engineer',
          status: 'working',
          reputation: 0.92,
        },
        {
          id: '2',
          companyId: 'demo-1',
          name: 'Sarah Williams',
          position: 'Product Manager',
          status: 'idle',
          reputation: 0.88,
        },
        {
          id: '3',
          companyId: 'demo-1',
          name: 'James Murphy',
          position: 'Designer',
          status: 'reviewing',
          reputation: 0.85,
        },
      ])
    } catch (error) {
      console.error('Failed to load minions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddMinion = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Call API to create minion
    setFormData({ name: '' })
    setShowForm(false)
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
                  onChange={(e) => setFormData({ name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
                  required
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700"
                >
                  Create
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
        <div className="grid grid-cols-3 gap-6">
          {minions.map((minion) => (
            <div key={minion.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-primary">{minion.name}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(minion.status)}`}>
                    {minion.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-2">{minion.position || 'Unassigned'}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Reputation</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-success h-2 rounded-full"
                      style={{ width: `${minion.reputation * 100}%` }}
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
          ))}
        </div>
      </div>
    </main>
  )
}
