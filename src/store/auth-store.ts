import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserType = 'TECHNICIAN' | 'AGENCY' | 'ORGANIZER' | 'PROVIDER'

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  city?: string
  avatar?: string
  userType: UserType
  bio?: string
  isVerified: boolean
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
  updateUser: (user: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
    }),
    {
      name: 'spectacle-maroc-auth',
    }
  )
)
