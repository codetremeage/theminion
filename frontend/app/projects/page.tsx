'use client'

import { useEffect, useState } from 'react'

export default function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', description: '' })

  const projects_data = [
    {
      id: '1',
      name: 'Q1 Launch Initiative',
      description: 'Build and launch new product features',
      status: 'in-progress',
      progress: 65,
    },
    {
      id: '2',
      name: 'Customer Portal Redesign',
      description: 'Modernize the customer dashboard',
      status: 'planning',
      progress: 20,
    },
    {
      id: '3',
      name: 'API Performance Optimization',
      description: 'Improve API response times by 40%',
      status: 'completed',
      progress: 100,
    },
  ]

  useEffect(() => {
    setProjects(projects_data)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning':
        return 'bg-gray-100 text-gray-800'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-primary">Projects & Goals</h1>
            <p className="text-gray-600 mt-2">Track company objectives</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            New Project
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Projects List */}
        <div className="space-y-4">
          {projects.map((project: any) => (
            <div key={project.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-primary">{project.name}</h3>
                  <p className="text-gray-600">{project.description}</p>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-secondary h-2 rounded-full"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-500 mt-2">{project.progress}% Complete</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
