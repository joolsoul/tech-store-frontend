import client from './client'
import { Order, OrderPage } from '../types'

interface CreateOrderRequest {
  userId: number
  items: { productId: number; productName: string; price: number; quantity: number }[]
  shippingAddress: string
  notes?: string
}

export const ordersApi = {
  create: (data: CreateOrderRequest) =>
    client.post<Order>('/orders', data),

  getById: (id: number) =>
    client.get<Order>(`/orders/${id}`),

  getUserOrders: (userId: number, page = 0, size = 20) =>
    client.get<OrderPage>(`/orders/user/${userId}`, { params: { page, size } }),

  updateStatus: (id: number, status: string) =>
    client.patch<Order>(`/orders/${id}/status`, null, { params: { status } }),
}