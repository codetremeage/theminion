export interface User {
  id: string
  email: string
  name: string
}

export interface Company {
  id: string
  name: string
  industry: string
  description?: string
  ownerId: string
  status: string
}

export interface Minion {
  id: string
  companyId: string
  name: string
  position?: string
  status: 'idle' | 'working' | 'reviewing' | 'blocked' | 'offline'
  reputation: number
}
