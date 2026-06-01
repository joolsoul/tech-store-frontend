export interface Product {
  id: number
  name: string
  slug: string
  description: string
  price: number
  originalPrice: number | null
  sku: string
  brand: string
  imageUrl: string | null
  categoryId: number
  categoryName: string
  stockQuantity: number
  rating: number
  reviewCount: number
  active: boolean
  createdAt: string
}

export interface Category {
  id: number
  name: string
  slug: string
  description: string
  parentId: number | null
  children: Category[]
}

export interface ProductPage {
  content: Product[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  last: boolean
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  userId: number
  email: string
  role: string
}

export interface UserProfile {
  id: number
  userId: number
  firstName: string
  lastName: string
  phone: string
  address: string
  createdAt: string
}

export interface OrderItem {
  id: number
  productId: number
  productName: string
  price: number
  quantity: number
  subtotal: number
}

export interface Order {
  id: number
  userId: number
  status: string
  totalAmount: number
  shippingAddress: string
  notes: string
  items: OrderItem[]
  createdAt: string
  updatedAt: string
}

export interface OrderPage {
  content: Order[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  last: boolean
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface RecommendedProduct {
  id: number
  name: string
  slug: string
  price: number
  brand: string
  imageUrl: string | null
  rating: number
  score: number
}

export interface RecommendationResponse {
  userId: number
  strategy: string
  products: RecommendedProduct[]
}

export interface Favorite {
  id: number
  productId: number
  createdAt: string
}