import { create } from 'zustand'
import { User } from '@/types'

interface AuthState {
  token: string | null
  userId: string | null
  user: User | null
  companyId?: string | null
  setAuth: (token: string | null, userId: string | null, user: User | null, companyId?: string | null) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  userId: null,
  user: null,
  companyId: null,
  setAuth: (token, userId, user, companyId = null) => set({ token, userId, user, companyId }),
  clearAuth: () => set({ token: null, userId: null, user: null, companyId: null }),
}))
