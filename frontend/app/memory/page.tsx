'use client'

import { useState } from 'react'

export default function MemoryPage() {
  const [memories, setMemories] = useState([
    {
      id: '1',
      type: 'success',
      content: 'Successfully implemented authentication system with JWT',
      tags: 'backend, auth',
      createdAt: '2 hours ago',
    },
    {
      id: '2',
      type: 'experience',
      content: 'Learned that parallel deployments reduce overall time to market',
      tags: 'deployment, learning',
      createdAt: '5 hours ago',
    },
    {
      id: '3',
      type: 'insight',
      content: 'API rate limiting should be implemented on all public endpoints',
      tags: 'backend, api, security',
      createdAt: '1 day ago',
    },
  ])

  const [searchQuery, setSearchQuery] = useState('')

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-100 text-green-800'
      case 'experience':
        return 'bg-blue-100 text-blue-800'
      case 'insight':
        return 'bg-yellow-100 text-yellow-800'
      case 'failure':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredMemories = memories.filter(
    (m) =>
      m.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.tags.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-primary">Company Memory</h1>
          <p className="text-gray-600 mt-2">Collective knowledge and learnings</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search memories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
          />
        </div>

        {/* Memories Grid */}
        <div className="grid gap-4">
          {filteredMemories.map((memory) => (
            <div key={memory.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-2">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeColor(memory.type)}`}>
                  {memory.type}
                </span>
                <span className="text-sm text-gray-500">{memory.createdAt}</span>
              </div>
              <p className="text-gray-800 mb-3">{memory.content}</p>
              <div className="flex gap-2 flex-wrap">
                {memory.tags.split(',').map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredMemories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No memories found matching your search.</p>
          </div>
        )}
      </div>
    </main>
  )
}
