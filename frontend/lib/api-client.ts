import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/store/auth.store'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor - add auth token
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = useAuthStore.getState().token
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor - handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          useAuthStore.getState().clearAuth()
          if (typeof window !== 'undefined') {
            window.location.href = '/login'
          }
        }
        return Promise.reject(error)
      }
    )
  }

  // Auth endpoints
  async login(email: string, password: string) {
    const response = await this.client.post('/auth/login', { email, password })
    return response.data
  }

  async register(data: { email: string; password: string; name: string }) {
    const response = await this.client.post('/auth/register', data)
    return response.data
  }

  // Company endpoints
  async getCompanies() {
    const response = await this.client.get('/companies')
    return response.data
  }

  async getCompany(id: string) {
    const response = await this.client.get(`/companies/${id}`)
    return response.data
  }

  async createCompany(data: { name: string; description?: string; industry?: string }) {
    const response = await this.client.post('/companies', data)
    return response.data
  }

  async updateCompany(id: string, data: Partial<{ name: string; description: string }>) {
    const response = await this.client.patch(`/companies/${id}`, data)
    return response.data
  }

  async deleteCompany(id: string) {
    const response = await this.client.delete(`/companies/${id}`)
    return response.data
  }

  // Organization endpoints
  async getOrganization(companyId: string) {
    const response = await this.client.get(`/organizations/${companyId}`)
    return response.data
  }

  async getOrgStructure(companyId: string) {
    const response = await this.client.get(`/organizations/${companyId}/structure`)
    return response.data
  }

  async createOrgNode(companyId: string, data: { name: string; type: 'department' | 'team' | 'division'; description?: string; parentId?: string }) {
    const response = await this.client.post(`/organizations/${companyId}/nodes`, data)
    return response.data
  }

  async updateOrgNode(nodeId: string, data: Partial<{ name: string; type: string; description: string; parentId: string }>) {
    const response = await this.client.patch(`/organizations/nodes/${nodeId}`, data)
    return response.data
  }

  async deleteOrgNode(nodeId: string) {
    const response = await this.client.delete(`/organizations/nodes/${nodeId}`)
    return response.data
  }

  async createPosition(nodeId: string, data: { name: string; description?: string; companyId: string }) {
    const response = await this.client.post(`/organizations/nodes/${nodeId}/positions`, data)
    return response.data
  }

  async getPositions(nodeId: string) {
    const response = await this.client.get(`/organizations/nodes/${nodeId}/positions`)
    return response.data
  }

  async updatePosition(positionId: string, data: Partial<{ name: string; description: string }>) {
    const response = await this.client.patch(`/organizations/positions/${positionId}`, data)
    return response.data
  }

  async deletePosition(positionId: string) {
    const response = await this.client.delete(`/organizations/positions/${positionId}`)
    return response.data
  }

  // Minion endpoints
  async getMinions(companyId: string) {
    const response = await this.client.get(`/minions/${companyId}/list`)
    return response.data
  }

  async getMinion(id: string) {
    const response = await this.client.get(`/minions/${id}`)
    return response.data
  }

  async hireMinion(companyId: string, data: { name: string; positionId?: string; departmentId?: string }) {
    const response = await this.client.post(`/minions/${companyId}/hire`, data)
    return response.data
  }

  async updateMinion(id: string, data: Partial<{ name: string; role: string; capabilities: string[]; departmentId: string; status: string }>) {
    const response = await this.client.patch(`/minions/${id}`, data)
    return response.data
  }

  async fireMinion(id: string) {
    const response = await this.client.delete(`/minions/${id}`)
    return response.data
  }

  // Project endpoints
  async getProjects(companyId: string) {
    const response = await this.client.get(`/projects/${companyId}`)
    return response.data
  }

  async getProject(id: string) {
    const response = await this.client.get(`/projects/${id}`)
    return response.data
  }

  async createProject(companyId: string, data: { title: string; description?: string; status?: string; priority?: string }) {
    const response = await this.client.post(`/projects/${companyId}`, data)
    return response.data
  }

  async updateProject(id: string, data: Partial<{ title: string; description: string; status: string; priority: string }>) {
    const response = await this.client.patch(`/projects/${id}`, data)
    return response.data
  }

  async deleteProject(id: string) {
    const response = await this.client.delete(`/projects/${id}`)
    return response.data
  }

  // Work Unit endpoints
  async getWorkUnits(projectId: string) {
    const response = await this.client.get(`/work-units/${projectId}`)
    return response.data
  }

  async getWorkUnit(id: string) {
    const response = await this.client.get(`/work-units/${id}`)
    return response.data
  }

  async createWorkUnit(projectId: string, data: { title: string; description: string; objectiveId?: string; assignedMinionId?: string }) {
    const response = await this.client.post(`/work-units/${projectId}`, data)
    return response.data
  }

  async updateWorkUnit(id: string, data: Partial<{ title: string; description: string; status: string; assignedMinionId: string }>) {
    const response = await this.client.patch(`/work-units/${id}`, data)
    return response.data
  }

  async deleteWorkUnit(id: string) {
    const response = await this.client.delete(`/work-units/${id}`)
    return response.data
  }

  // Communications endpoints (minion-based inbox/outbox)
  async getInbox(minionId: string) {
    const response = await this.client.get(`/communications/inbox/${minionId}`)
    return response.data
  }

  async getOutbox(minionId: string) {
    const response = await this.client.get(`/communications/outbox/${minionId}`)
    return response.data
  }

  async sendMessage(data: { fromMinionId: string; toMinionId: string; subject: string; body: string; priority?: 'low' | 'normal' | 'high' | 'urgent' }) {
    const response = await this.client.post('/communications/send', data)
    return response.data
  }

  // Memory endpoints
  async getMemories(companyId: string, params?: { minionId?: string; type?: string; limit?: number; offset?: number }) {
    const response = await this.client.get(`/memory/${companyId}`, { params })
    return response.data
  }

  async searchMemories(companyId: string, query: string, params?: { minionId?: string; limit?: number }) {
    const response = await this.client.post(`/memory/${companyId}/search`, { query, ...params })
    return response.data
  }

  async createMemory(companyId: string, data: { minionId: string; content: string; type: string; tags?: string[] }) {
    const response = await this.client.post(`/memory/${companyId}`, data)
    return response.data
  }

  // Events endpoints
  async getEvents(companyId: string, params?: { limit?: number; offset?: number }) {
    const response = await this.client.get(`/events/${companyId}`, { params })
    return response.data
  }

  // Brain endpoints (AI) - proxied through NestJS backend for auth
  async planGoal(data: { goalId: string; goalTitle: string; goalDescription: string; companyId: string; context?: string }) {
    const response = await this.client.post('/brain/plan', data)
    return response.data
  }

  async assignWorkUnit(data: { workUnitId: string; workUnitTitle: string; requiredCapabilities: string[]; companyId: string; minions: any[] }) {
    const response = await this.client.post('/brain/assign', data)
    return response.data
  }

  async executeWorkUnit(data: { workUnitId: string; title: string; description: string; assignedMinionId: string; companyId: string }) {
    const response = await this.client.post('/brain/execute', data)
    return response.data
  }

  async learnFromReview(data: { workUnitId: string; minionId: string; taskTitle: string; reviewFeedback: string; reviewScore: number }) {
    const response = await this.client.post('/brain/learn', data)
    return response.data
  }

  async negotiate(data: { minionId: string; requiredCapabilities: string[]; availableCapabilities: string[]; context?: string }) {
    const response = await this.client.post('/brain/negotiate', data)
    return response.data
  }

  // Health check
  async healthCheck() {
    const response = await this.client.get('/health')
    return response.data
  }

  // Expose the underlying axios instance for custom requests
  get axios() {
    return this.client
  }
}

export const apiClient = new ApiClient()
export default apiClient
