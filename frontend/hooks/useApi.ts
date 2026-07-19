import { useState, useEffect, useCallback } from 'react'
import apiClient from '@/lib/api-client'

// Generic hook for API calls
export function useApi<T>(
  apiCall: () => Promise<T>,
  dependencies: unknown[] = []
) {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const execute = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await apiCall()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'))
    } finally {
      setIsLoading(false)
    }
  }, dependencies)

  useEffect(() => {
    execute()
  }, [execute])

  const refetch = useCallback(() => {
    execute()
  }, [execute])

  return { data, error, isLoading, refetch }
}

// Hook for mutations (POST, PATCH, DELETE)
export function useMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>
) {
  const [data, setData] = useState<TData | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const mutate = useCallback(
    async (variables: TVariables) => {
      setIsLoading(true)
      setError(null)
      try {
        const result = await mutationFn(variables)
        setData(result)
        return result
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Unknown error')
        setError(error)
        throw error
      } finally {
        setIsLoading(false)
      }
    },
    [mutationFn]
  )

  const reset = useCallback(() => {
    setData(null)
    setError(null)
    setIsLoading(false)
  }, [])

  return { data, error, isLoading, mutate, reset }
}

// Company hooks
export function useCompanies() {
  return useApi(() => apiClient.getCompanies())
}

export function useCompany(id: string) {
  return useApi(() => apiClient.getCompany(id), [id])
}

export function useCreateCompany() {
  return useMutation((data: { name: string; description?: string; industry?: string }) =>
    apiClient.createCompany(data)
  )
}

export function useUpdateCompany() {
  return useMutation(
    ({ id, data }: { id: string; data: Partial<{ name: string; description: string }> }) =>
      apiClient.updateCompany(id, data)
  )
}

export function useDeleteCompany() {
  return useMutation((id: string) => apiClient.deleteCompany(id))
}

// Organization hooks
export function useOrganization(companyId: string) {
  return useApi(() => apiClient.getOrgStructure(companyId), [companyId])
}

export function useCreateOrgNode(companyId: string) {
  return useMutation((data: { name: string; type: 'department' | 'team' | 'division'; description?: string; parentId?: string }) =>
    apiClient.createOrgNode(companyId, data)
  )
}

export function useUpdateOrgNode() {
  return useMutation(
    ({ nodeId, data }: { nodeId: string; data: Partial<{ name: string; type: string; description: string; parentId: string }> }) =>
      apiClient.updateOrgNode(nodeId, data)
  )
}

export function useDeleteOrgNode() {
  return useMutation((nodeId: string) => apiClient.deleteOrgNode(nodeId))
}

// Minion hooks
export function useMinions(companyId: string) {
  return useApi(() => apiClient.getMinions(companyId), [companyId])
}

export function useMinion(id: string) {
  return useApi(() => apiClient.getMinion(id), [id])
}

export function useHireMinion(companyId: string) {
  return useMutation((data: { name: string; role: string; capabilities: string[]; departmentId?: string }) =>
    apiClient.hireMinion(companyId, data)
  )
}

export function useUpdateMinion() {
  return useMutation(
    ({ id, data }: { id: string; data: Partial<{ name: string; role: string; capabilities: string[]; departmentId: string; status: string }> }) =>
      apiClient.updateMinion(id, data)
  )
}

export function useFireMinion() {
  return useMutation((id: string) => apiClient.fireMinion(id))
}

// Project hooks
export function useProjects(companyId: string) {
  return useApi(() => apiClient.getProjects(companyId), [companyId])
}

export function useProject(id: string) {
  return useApi(() => apiClient.getProject(id), [id])
}

export function useCreateProject(companyId: string) {
  return useMutation((data: { title: string; description?: string; status?: string; priority?: string }) =>
    apiClient.createProject(companyId, data)
  )
}

export function useUpdateProject() {
  return useMutation(
    ({ id, data }: { id: string; data: Partial<{ title: string; description: string; status: string; priority: string }> }) =>
      apiClient.updateProject(id, data)
  )
}

export function useDeleteProject() {
  return useMutation((id: string) => apiClient.deleteProject(id))
}

// Work Unit hooks
export function useWorkUnits(projectId: string) {
  return useApi(() => apiClient.getWorkUnits(projectId), [projectId])
}

export function useWorkUnit(id: string) {
  return useApi(() => apiClient.getWorkUnit(id), [id])
}

export function useCreateWorkUnit(projectId: string) {
  return useMutation((data: { title: string; description: string; objectiveId?: string; assignedMinionId?: string }) =>
    apiClient.createWorkUnit(projectId, data)
  )
}

export function useUpdateWorkUnit() {
  return useMutation(
    ({ id, data }: { id: string; data: Partial<{ title: string; description: string; status: string; assignedMinionId: string }> }) =>
      apiClient.updateWorkUnit(id, data)
  )
}

export function useDeleteWorkUnit() {
  return useMutation((id: string) => apiClient.deleteWorkUnit(id))
}

// Communications hooks (minion-based inbox/outbox)
export function useInbox(minionId: string) {
  return useApi(() => apiClient.getInbox(minionId), [minionId])
}

export function useOutbox(minionId: string) {
  return useApi(() => apiClient.getOutbox(minionId), [minionId])
}

export function useSendMessage() {
  return useMutation((data: { fromMinionId: string; toMinionId: string; subject: string; body: string; priority?: 'low' | 'normal' | 'high' | 'urgent' }) =>
    apiClient.sendMessage(data)
  )
}

// Memory hooks
export function useMemories(companyId: string, params?: { minionId?: string; type?: string; limit?: number; offset?: number }) {
  return useApi(() => apiClient.getMemories(companyId, params), [companyId, params])
}

export function useSearchMemories(companyId: string) {
  return useMutation((data: { query: string; minionId?: string; limit?: number }) =>
    apiClient.searchMemories(companyId, data.query, data)
  )
}

export function useCreateMemory(companyId: string) {
  return useMutation((data: { minionId: string; content: string; type: string; tags?: string[] }) =>
    apiClient.createMemory(companyId, data)
  )
}

// Events hooks
export function useEvents(companyId: string, params?: { limit?: number; offset?: number }) {
  return useApi(() => apiClient.getEvents(companyId, params), [companyId, params])
}

// Brain (AI) hooks
export function usePlanGoal() {
  return useMutation((data: { goalId: string; goalTitle: string; goalDescription: string; companyId: string; context?: string }) =>
    apiClient.planGoal(data)
  )
}

export function useAssignWorkUnit() {
  return useMutation((data: { workUnitId: string; workUnitTitle: string; requiredCapabilities: string[]; companyId: string; minions: any[] }) =>
    apiClient.assignWorkUnit(data)
  )
}

export function useExecuteWorkUnit() {
  return useMutation((data: { workUnitId: string; title: string; description: string; assignedMinionId: string; companyId: string }) =>
    apiClient.executeWorkUnit(data)
  )
}

export function useLearnFromReview() {
  return useMutation((data: { workUnitId: string; minionId: string; taskTitle: string; reviewFeedback: string; reviewScore: number }) =>
    apiClient.learnFromReview(data)
  )
}

export function useNegotiate() {
  return useMutation((data: { minionId: string; requiredCapabilities: string[]; availableCapabilities: string[]; context?: string }) =>
    apiClient.negotiate(data)
  )
}

// Health check
export function useHealthCheck() {
  return useApi(() => apiClient.healthCheck())
}