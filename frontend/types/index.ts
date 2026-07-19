export interface User {
  id: string
  email: string
  name: string
  onboardingCompleted: boolean
}

export interface Company {
  id: string
  name: string
  industry: string
  description?: string
  ownerId: string
  status: string
  orgNodes?: OrgNode[]
  minions?: Minion[]
  projects?: Project[]
  workUnits?: WorkUnit[]
  members?: CompanyMember[]
}

export interface OrgNode {
  id: string
  companyId: string
  name: string
  type: string
  parentId?: string
  children?: OrgNode[]
  positions?: Position[]
  minions?: Minion[]
}

export interface Position {
  id: string
  companyId: string
  nodeId: string
  name: string
  description?: string
}

export interface Minion {
  id: string
  companyId: string
  name: string
  positionId?: string
  departmentId?: string
  status: 'idle' | 'working' | 'waiting' | 'blocked' | 'reviewing' | 'escalated' | 'offline'
  reputation: number
  authorityLevel: number
}

export interface Project {
  id: string
  companyId: string
  title: string
  description?: string
  status: string
  priority?: string
  createdAt: string
  updatedAt: string
}

export interface WorkUnit {
  id: string
  projectId: string
  title: string
  description?: string
  status: string
  assigneeId?: string
  createdAt: string
  updatedAt: string
}

export interface CompanyMember {
  id: string
  userId: string
  companyId: string
  role: string
  user?: User
}

export interface Message {
  id: string
  companyId: string
  senderId: string
  recipientId: string
  type: string
  subject: string
  content: string
  status: string
  createdAt: string
  sender?: Minion
  recipient?: Minion
}

export interface Memory {
  id: string
  companyId: string
  minionId: string
  content: string
  type: string
  tags?: string[]
  createdAt: string
  minion?: Minion
}
