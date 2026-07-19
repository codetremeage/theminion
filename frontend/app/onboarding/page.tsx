'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth.store'
import { useStateResolver } from '@/hooks/useStateResolver'
import apiClient from '@/lib/api-client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { Loader2, Building2, Users, Target, Zap, Code, Briefcase, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Template {
  id: string
  name: string
  description: string
  industry: string
  icon: React.ReactNode
  departments: string[]
  roles: string[]
  color: string
}

const templates: Template[] = [
  {
    id: 'tech-startup',
    name: 'Tech Startup',
    description: 'Modern software company with engineering, product, and growth teams',
    industry: 'Technology',
    icon: <Code className="w-8 h-8" />,
    departments: ['Engineering', 'Product', 'Design', 'Growth', 'Operations'],
    roles: ['CTO', 'Lead Engineer', 'Product Manager', 'Designer', 'Growth Lead', 'DevOps'],
    color: 'bg-blue-500',
  },
  {
    id: 'creative-agency',
    name: 'Creative Agency',
    description: 'Design, marketing, and creative services agency',
    industry: 'Creative Services',
    icon: <Sparkles className="w-8 h-8" />,
    departments: ['Creative', 'Strategy', 'Account Management', 'Production', 'Operations'],
    roles: ['Creative Director', 'Art Director', 'Copywriter', 'Strategist', 'Account Manager', 'Producer'],
    color: 'bg-purple-500',
  },
  {
    id: 'consulting-firm',
    name: 'Consulting Firm',
    description: 'Professional services with partners, consultants, and analysts',
    industry: 'Consulting',
    icon: <Briefcase className="w-8 h-8" />,
    departments: ['Strategy', 'Operations', 'Technology', 'Human Capital', 'Business Development'],
    roles: ['Managing Partner', 'Principal', 'Senior Consultant', 'Consultant', 'Analyst', 'Business Developer'],
    color: 'bg-green-500',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Brand',
    description: 'Direct-to-consumer brand with marketing, operations, and customer experience',
    industry: 'E-Commerce',
    icon: <Zap className="w-8 h-8" />,
    departments: ['Marketing', 'Operations', 'Customer Experience', 'Product', 'Finance'],
    roles: ['CMO', 'Head of Ops', 'CX Lead', 'Product Manager', 'Growth Marketer', 'Supply Chain'],
    color: 'bg-orange-500',
  },
  {
    id: 'custom',
    name: 'Build from Scratch',
    description: 'Start with a blank slate and design your own organization structure',
    industry: 'Any',
    icon: <Building2 className="w-8 h-8" />,
    departments: [],
    roles: [],
    color: 'bg-gray-500',
  },
]

export default function OnboardingPage() {
  const router = useRouter()
  const setAuth = useAuthStore((state) => state.setAuth)
  const { onOnboardingComplete } = useStateResolver()
  const [step, setStep] = useState<'welcome' | 'template' | 'details' | 'creating'>('welcome')
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const [companyName, setCompanyName] = useState('')
  const [companyDescription, setCompanyDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template)
    if (template.id === 'custom') {
      setStep('details')
    } else {
      setStep('details')
    }
  }

  const handleCreateCompany = async () => {
    if (!companyName.trim()) {
      setError('Company name is required')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Create company
      const companyRes = await apiClient.createCompany({
        name: companyName,
        description: companyDescription,
        industry: selectedTemplate?.industry || 'Technology',
      })

      const company = companyRes.data || companyRes

      // If template selected (not custom), create departments and roles
      if (selectedTemplate && selectedTemplate.id !== 'custom') {
        await createTemplateStructure(company.id, selectedTemplate)
      }

      // Use StateResolver to handle post-onboarding navigation
      await onOnboardingComplete(company.id)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create company')
    } finally {
      setLoading(false)
    }
  }

  const createTemplateStructure = async (companyId: string, template: Template) => {
    try {
      // Create departments as org nodes
      const departmentNodes: Record<string, string> = {}

      for (const deptName of template.departments) {
        const nodeRes = await apiClient.createOrgNode(companyId, {
          name: deptName,
          type: 'department',
          description: `${deptName} department`,
        })
        departmentNodes[deptName] = nodeRes.data?.id || nodeRes.id
      }

      // Create positions for each department
      for (const roleName of template.roles) {
        // Assign roles to appropriate departments (simplified mapping)
        const deptName = template.departments[0] // Default to first department
        const nodeId = departmentNodes[deptName]
        if (nodeId) {
          await apiClient.createPosition(nodeId, {
            name: roleName,
            description: `${roleName} position`,
            companyId,
          })
        }
      }
    } catch (err) {
      console.error('Failed to create template structure:', err)
    }
  }

  const handleLogin = async (email: string, password: string) => {
    setLoading(true)
    setError('')
    try {
      const response = await apiClient.login(email, password)
      const { token, user } = response
      setAuth(token, user.id, user)
      
      // Check if user has a company
      const companies = await apiClient.getCompanies()
      if (companies.data && companies.data.length > 0) {
        router.push('/dashboard')
      } else {
        setStep('welcome')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  if (step === 'welcome') {
    return (
      <main className="min-h-screen bg-gradient-to-br from-primary to-blue-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-12 w-full max-w-2xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary mb-6">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-primary mb-4">Welcome to THE MINION</h1>
            <p className="text-gray-600 text-lg">
              Build your autonomous company. Set up your organization structure,
              hire AI minions, and start achieving your goals.
            </p>
          </div>

          <div className="space-y-4">
            <Button
              className="w-full py-4 text-lg"
              onClick={() => setStep('template')}
              disabled={loading}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              Get Started
            </Button>
            
            <Button
              variant="outline"
              className="w-full py-4 text-lg"
              onClick={() => router.push('/login')}
            >
              Already have an account? Sign In
            </Button>
          </div>
        </div>
      </main>
    )
  }

  if (step === 'template') {
    return (
      <main className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-primary mb-4">Choose Your Template</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Select a pre-built organization structure or start from scratch.
              Templates include departments, roles, and suggested minion positions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <Card
                key={template.id}
                className={cn(
                  'cursor-pointer transition-all hover:shadow-xl',
                  selectedTemplate?.id === template.id
                    ? 'ring-2 ring-primary border-primary'
                    : 'border-gray-200'
                )}
                onClick={() => handleTemplateSelect(template)}
              >
                <CardHeader className="pb-4">
                  <div className={cn('inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4', template.color)}>
                    <span className="text-white">{template.icon}</span>
                  </div>
                  <CardTitle className="text-xl">{template.name}</CardTitle>
                  <CardDescription className="text-gray-600">{template.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Industry</p>
                      <p className="text-sm text-gray-900">{template.industry}</p>
                    </div>
                    {template.departments.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-500">Departments</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {template.departments.map((dept) => (
                            <span
                              key={dept}
                              className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded"
                            >
                              {dept}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {template.roles.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-500">Key Roles</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {template.roles.slice(0, 4).map((role) => (
                            <span
                              key={role}
                              className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded"
                            >
                              {role}
                            </span>
                          ))}
                          {template.roles.length > 4 && (
                            <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-500 rounded">
                              +{template.roles.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button
              size="lg"
              className="w-full max-w-md"
              onClick={() => setStep('details')}
              disabled={!selectedTemplate || loading}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : 'Continue'}
            </Button>
          </div>
        </div>
      </main>
    )
  }

  if (step === 'details') {
    const isCustom = selectedTemplate?.id === 'custom'
    
    return (
      <main className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <Button variant="ghost" size="sm" onClick={() => setStep('template')}>
              ← Back to Templates
            </Button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-primary mb-2">
                {isCustom ? 'Create Your Company' : `Set Up ${selectedTemplate?.name}`}
              </h1>
              <p className="text-gray-600">
                {isCustom
                  ? 'Design your organization from the ground up'
                  : 'Customize your template and create your company'}
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <form onSubmit={(e) => { e.preventDefault(); handleCreateCompany(); }} className="space-y-6">
              <div>
                <Label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name *
                </Label>
                <Input
                  id="companyName"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder={isCustom ? "Enter your company name" : `${selectedTemplate?.name} Inc.`}
                  className="w-full"
                  required
                />
              </div>

              <div>
                <Label htmlFor="companyDescription" className="block text-sm font-medium text-gray-700 mb-2">
                  Description (Optional)
                </Label>
                <textarea
                  id="companyDescription"
                  value={companyDescription}
                  onChange={(e) => setCompanyDescription(e.target.value)}
                  placeholder={isCustom 
                    ? "Describe your company's mission and vision" 
                    : selectedTemplate?.description
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent"
                  rows={3}
                />
              </div>

              {!isCustom && selectedTemplate && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-medium text-blue-900 mb-2">Template Structure Preview</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-blue-800">Departments ({selectedTemplate.departments.length})</p>
                      <p className="text-blue-700">{selectedTemplate.departments.join(', ')}</p>
                    </div>
                    <div>
                      <p className="font-medium text-blue-800">Roles ({selectedTemplate.roles.length})</p>
                      <p className="text-blue-700">{selectedTemplate.roles.join(', ')}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t">
                <Button
                  type="submit"
                  className="w-full py-3 text-lg"
                  disabled={loading || !companyName.trim()}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Creating Company...
                    </>
                  ) : (
                    `Create ${isCustom ? 'Company' : `${selectedTemplate?.name} Company`}`
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    )
  }

  return null
}