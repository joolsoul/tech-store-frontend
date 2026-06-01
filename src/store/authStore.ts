import { create } from 'zustand'

interface AuthState {
  accessToken: string | null
  userId: number | null
  email: string | null
  role: string | null
  isAuthenticated: boolean
  login: (accessToken: string, refreshToken: string, userId: number, email: string, role: string) => void
  logout: () => void
  initialize: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  userId: null,
  email: null,
  role: null,
  isAuthenticated: false,

  login: (accessToken, refreshToken, userId, email, role) => {
    localStorage.setItem('accessToken', accessToken)
    localStorage.setItem('refreshToken', refreshToken)
    localStorage.setItem('userId', userId.toString())
    localStorage.setItem('email', email)
    localStorage.setItem('role', role)
    set({ accessToken, userId, email, role, isAuthenticated: true })
  },

  logout: () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('userId')
    localStorage.removeItem('email')
    localStorage.removeItem('role')
    set({ accessToken: null, userId: null, email: null, role: null, isAuthenticated: false })
  },

  initialize: () => {
    const accessToken = localStorage.getItem('accessToken')
    const userId = localStorage.getItem('userId')
    const email = localStorage.getItem('email')
    const role = localStorage.getItem('role')
    if (accessToken && userId) {
      set({
        accessToken,
        userId: parseInt(userId),
        email,
        role,
        isAuthenticated: true,
      })
    }
  },
}))