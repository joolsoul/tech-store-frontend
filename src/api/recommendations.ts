import client from './client'
import { RecommendationResponse } from '../types'

export const recommendationsApi = {
  getForUser: (userId: number, limit = 10) =>
    client.get<RecommendationResponse>(`/recommendations/user/${userId}`, {
      params: { limit },
    }),

  getSimilar: (productId: number, limit = 10) =>
    client.get<RecommendationResponse>(`/recommendations/similar/${productId}`, {
      params: { limit },
    }),
}