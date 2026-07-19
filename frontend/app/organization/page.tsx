'use client'

import { useState, useEffect } from 'react'
import { useOrganization, useCreateOrgNode } from '@/hooks/use-api'
import { useAuthStore } from '@/store/auth.store'
import apiClient from '@/lib/api-client'
import { OrgSkeleton } from '@/components/organization/OrgSkeleton'

export default function OrganizationPage() {
  const { companyId, token, userId, setAuth } = useAuthStore()
  const { data: orgStructure, isLoading, error, refetch } = useOrganization(companyId || '')
  const { mutate: createOrgNode, isLoading: isCreating } = useCreateOrgNode()
  
  const [newNodeName, setNewNodeName] = useState('')
  const [newNodeType, setNewNodeType] = useState<'department' | 'team' | 'division'>('department')
  const [showForm, setShowForm] = useState(false)
  const [selectedParentId, setSelectedParentId] = useState<string | null>(null)

  const renderOrgTree = (nodes: any[], level: number = 0) => (
    <div className="ml-6 border-l-2 border-gray-300">
      {nodes.map((node: any) => (
        <div key={node.id} className="ml-4">
          <div className="flex items-center py-2">
            <div className="px-3 py-1 bg-secondary text-white rounded-lg font-medium">
              {node.name}
              <span className="ml-2 px-2 py-0.5 text-xs bg-gray-700 rounded">{node.type}</span>
            </div>
            <button
              onClick={() => setSelectedParentId(node.id)}
              className="ml-2 px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
            >
              Add Child
            </button>
          </div>
          {node.children && node.children.length > 0 && (
            <div>{renderOrgTree(node.children, level + 1)}</div>
          )}
        </div>
      ))}
    </div>
  )

  const handleAddNode = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newNodeName.trim() || !companyId) return

    try {
      await createOrgNode({
        companyId,
        data: {
          name: newNodeName,
          type: newNodeType,
          parentId: selectedParentId || undefined,
        },
      })
      setNewNodeName('')
      setShowForm(false)
      setSelectedParentId(null)
      refetch()
    } catch (err) {
      console.error('Failed to create org node:', err)
    }
  }

  // If no companyId in auth store, attempt to fetch the first company for the user
  useEffect(() => {
    if (!companyId && token) {
      apiClient.getCompanies().then((companies) => {
        if (companies && companies.length > 0) {
          // Update auth store with the retrieved companyId
          setAuth(token, userId, companies[0].id)
        }
      })
    }
  }, [companyId, token, userId, setAuth])

  if (!companyId) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary mb-4">No Company Selected</h1>
          <p className="text-gray-600">Please select a company to manage its organization structure.</p>
        </div>
      </main>
    )
  }

  if (isLoading) {
      return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          {/* Skeleton placeholder for organization chart */}
          <div className="w-full max-w-4xl p-4">
            <h2 className="text-xl font-semibold text-primary mb-4">Loading organization…</h2>
            <OrgSkeleton rows={8} />
          </div>
        </main>
      )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Error Loading Organization</h1>
          <p className="text-gray-600">{error.message}</p>
          <button
            onClick={() => refetch()}
            className="mt-4 px-4 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-primary">Organization Builder</h1>
            <p className="text-gray-600 mt-2">Design your company structure</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Add Department
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-3 gap-6">
          {/* Org Chart */}
          <div className="col-span-2 bg-white rounded-lg shadow p-8">
            <h2 className="text-xl font-bold text-primary mb-6">Organization Chart</h2>
            <div className="bg-gray-50 p-4 rounded-lg min-h-96">
              {orgStructure && orgStructure.length > 0 ? (
                <div>{renderOrgTree(orgStructure)}</div>
              ) : (
                <div className="text-center text-gray-500 py-20">
                  <p>No organization structure yet</p>
                  <p className="text-sm mt-2">Click "Add Department" to get started</p>
                </div>
              )}
            </div>
          </div>

          {/* Side Panel */}
          <div className="bg-white rounded-lg shadow p-6">
            {showForm && (
              <form onSubmit={handleAddNode} className="mb-6">
                <h3 className="font-bold text-primary mb-3">New {newNodeType.charAt(0).toUpperCase() + newNodeType.slice(1)}</h3>
                <input
                  type="text"
                  value={newNodeName}
                  onChange={(e) => setNewNodeName(e.target.value)}
                  placeholder={`${newNodeType} name`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-secondary"
                  required
                />
                <select
                  value={newNodeType}
                  onChange={(e) => setNewNodeType(e.target.value as 'department' | 'team' | 'division')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-secondary"
                >
                  <option value="department">Department</option>
                  <option value="team">Team</option>
                  <option value="division">Division</option>
                </select>
                {selectedParentId && (
                  <p className="text-sm text-gray-500 mb-3">Parent: {selectedParentId}</p>
                )}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={isCreating}
                    className="flex-1 px-3 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50"
                  >
                    {isCreating ? 'Adding...' : 'Add'}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowForm(false); setSelectedParentId(null); }}
                    className="flex-1 px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <h3 className="font-bold text-primary mb-4">Info</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Click "Add Child" on any node to add sub-departments</p>
              <p>• Departments can contain teams and divisions</p>
              <p>• Add positions to departments for minion assignments</p>
              <p>• Assign minions to roles in the Minions page</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
