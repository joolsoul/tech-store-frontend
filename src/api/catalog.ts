import client from './client'
import { Product, ProductPage, Category } from '../types'

export const catalogApi = {
  getProducts: (page = 0, size = 20) =>
    client.get<ProductPage>('/products', { params: { page, size } }),

  getProductById: (id: number) =>
    client.get<Product>(`/products/${id}`),

  getProductBySlug: (slug: string) =>
    client.get<Product>(`/products/slug/${slug}`),

  searchProducts: (query: string, page = 0, size = 20) =>
    client.get<ProductPage>('/products', { params: { search: query, page, size } }),

  getProductsByCategory: (categoryId: number, page = 0, size = 20) =>
    client.get<ProductPage>(`/products/category/${categoryId}`, { params: { page, size } }),

  getCategories: () =>
    client.get<Category[]>('/categories'),

  getProductsByIds: (ids: number[]) =>
    client.get<Product[]>('/products/batch', { params: { ids: ids.join(',') } }),
}