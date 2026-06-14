'use client'

import { useState } from 'react'

export default function OrganizationPage() {
  const [orgStructure, setOrgStructure] = useState({
    name: 'Engineering',
    children: [
      { name: 'Backend Team', children: [] },
      { name: 'Frontend Team', children: [] },
    ],
  })

  const [newNodeName, setNewNodeName] = useState('')
  const [showForm, setShowForm] = useState(false)

  const renderOrgTree = (node: any, level: number = 0) => (
    <div key={node.name} className={`ml-${level * 4}`}>
      <div className="flex items-center py-2">
        <div className="px-3 py-1 bg-secondary text-white rounded-lg font-medium">
          {node.name}
        </div>
      </div>
      {node.children && node.children.length > 0 && (
        <div className="ml-6 border-l-2 border-gray-300">
          {node.children.map((child: any) => renderOrgTree(child, level + 1))}
        </div>
      )}
    </div>
  )

  const handleAddNode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newNodeName.trim()) return

    setOrgStructure({
      ...orgStructure,
      children: [
        ...(orgStructure.children || []),
        { name: newNodeName, children: [] },
      ],
    })
    setNewNodeName('')
    setShowForm(false)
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
              {renderOrgTree(orgStructure)}
            </div>
          </div>

          {/* Side Panel */}
          <div className="bg-white rounded-lg shadow p-6">
            {showForm && (
              <form onSubmit={handleAddNode} className="mb-6">
                <h3 className="font-bold text-primary mb-3">New Department</h3>
                <input
                  type="text"
                  value={newNodeName}
                  onChange={(e) => setNewNodeName(e.target.value)}
                  placeholder="Department name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-secondary"
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-3 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <h3 className="font-bold text-primary mb-4">Info</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Drag nodes to reorganize</p>
              <p>• Click to edit details</p>
              <p>• Add positions to departments</p>
              <p>• Assign minions to roles</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
