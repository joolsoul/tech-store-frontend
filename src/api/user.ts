import client from './client'
import { UserProfile, Favorite } from '../types'

export const userApi = {
  getProfile: (userId: number) =>
    client.get<UserProfile>(`/users/${userId}/profile`),

  updateProfile: (userId: number, data: Partial<UserProfile>) =>
    client.put<UserProfile>(`/users/${userId}/profile`, data),

  getFavorites: (userId: number) =>
    client.get<Favorite[]>(`/users/${userId}/favorites`),

  addFavorite: (userId: number, productId: number) =>
    client.post(`/users/${userId}/favorites/${productId}`),

  removeFavorite: (userId: number, productId: number) =>
    client.delete(`/users/${userId}/favorites/${productId}`),

  trackView: (userId: number, productId: number) =>
    client.post(`/users/${userId}/views/${productId}`),
}