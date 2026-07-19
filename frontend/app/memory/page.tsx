'use client'

import { useState, useEffect } from 'react'
import { useMemories, useSearchMemories, useCreateMemory, useMinions } from '@/hooks/use-api'
import { useAuthStore } from '@/store/auth.store'
import { Memory, Minion } from '@/types'

export default function MemoryPage() {
  const { companyId } = useAuthStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [newMemoryContent, setNewMemoryContent] = useState('')
  const [newMemoryType, setNewMemoryType] = useState('insight')
  const [newMemoryTags, setNewMemoryTags] = useState('')
  const [selectedMinionId, setSelectedMinionId] = useState<string>('')

  // Fetch minions for the company
  const { data: minions, isLoading: minionsLoading } = useMinions(companyId || '')

  // Fetch memories
  const { data: memories, isLoading, error, refetch } = useMemories(companyId || '', {
    limit: 50,
    offset: 0,
  })

  // Search memories mutation
  const { mutate: searchMemories, isLoading: searching } = useSearchMemories()

  // Create memory mutation
  const { mutate: createMemory, isLoading: creating } = useCreateMemory()

  // Handle search
  const handleSearch = async () => {
    if (!searchQuery.trim() || !companyId) return
    try {
      await searchMemories({ companyId, query: searchQuery, params: { limit: 50 } })
      // The search results would be returned, but we need to handle them
      // For now, we'll just refetch
      refetch()
    } catch (err) {
      console.error('Search failed:', err)
    }
  }

  // Handle create memory
  const handleCreateMemory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMemoryContent.trim() || !selectedMinionId || !companyId) return

    try {
      await createMemory({
        companyId,
        data: {
          minionId: selectedMinionId,
          content: newMemoryContent,
          type: newMemoryType,
          tags: newMemoryTags.split(',').map(t => t.trim()).filter(Boolean),
        },
      })
      setNewMemoryContent('')
      setNewMemoryTags('')
      refetch()
    } catch (err) {
      console.error('Failed to create memory:', err)
    }
  }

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  if (!companyId) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please complete onboarding to access memory</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-primary">Company Memory</h1>
          <p className="text-gray-600 mt-2">Collective knowledge and learnings</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Create Memory Form */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Add New Memory</h2>
          <form onSubmit={handleCreateMemory} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Minion</label>
                <select
                  value={selectedMinionId}
                  onChange={(e) => setSelectedMinionId(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
                  required
                >
                  <option value="">Select minion...</option>
                  {minions.map((minion: Minion) => (
                    <option key={minion.id} value={minion.id}>
                      {minion.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={newMemoryType}
                  onChange={(e) => setNewMemoryType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
                >
                  <option value="success">Success</option>
                  <option value="experience">Experience</option>
                  <option value="insight">Insight</option>
                  <option value="failure">Failure</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
              <textarea
                value={newMemoryContent}
                onChange={(e) => setNewMemoryContent(e.target.value)}
                placeholder="What did you learn or accomplish?"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma-separated)</label>
              <input
                type="text"
                value={newMemoryTags}
                onChange={(e) => setNewMemoryTags(e.target.value)}
                placeholder="backend, auth, deployment"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
              />
            </div>
            <button
              type="submit"
              disabled={creating || !selectedMinionId}
              className="px-6 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {creating ? 'Saving...' : 'Save Memory'}
            </button>
          </form>
        </div>

        {/* Search */}
        <div className="mb-6 flex gap-2">
          <input
            type="text"
            placeholder="Search memories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary"
          />
          <button
            onClick={handleSearch}
            disabled={searching || !searchQuery.trim()}
            className="px-6 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {searching ? 'Searching...' : 'Search'}
          </button>
        </div>

        {/* Memories Grid */}
        <div className="grid gap-4">
          {isLoading ? (
            <div className="text-center text-gray-500 py-8">Loading memories...</div>
          ) : error ? (
            <div className="text-center text-red-500 py-8">Error loading memories: {error.message}</div>
          ) : memories && memories.length > 0 ? (
            memories.map((memory: Memory) => (
              <div key={memory.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTypeColor(memory.type)}`}>
                    {memory.type}
                  </span>
                  <span className="text-sm text-gray-500">{formatDate(memory.createdAt)}</span>
                </div>
                <p className="text-gray-800 mb-3">{memory.content}</p>
                {memory.tags && memory.tags.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {memory.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {memory.minion && (
                  <p className="mt-3 text-xs text-gray-500">Recorded by: {memory.minion.name}</p>
                )}
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 py-8">
              No memories found. Add your first memory above!
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
