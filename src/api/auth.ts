import client from './client'
import { AuthResponse } from '../types'

export const authApi = {
  login: (email: string, password: string) =>
    client.post<AuthResponse>('/auth/login', { email, password }),

  register: (email: string, password: string, firstName: string, lastName: string) =>
    client.post<AuthResponse>('/auth/register', { email, password, firstName, lastName }),

  refresh: (refreshToken: string) =>
    client.post<AuthResponse>('/auth/refresh', { refreshToken }),
}