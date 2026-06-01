import { create } from 'zustand'
import { CartItem, Product } from '../types'

interface CartState {
  items: CartItem[]
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  totalItems: () => number
  totalAmount: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: JSON.parse(localStorage.getItem('cart') || '[]'),

  addItem: (product, quantity = 1) => {
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id)
      let newItems: CartItem[]
      if (existing) {
        newItems = state.items.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        )
      } else {
        newItems = [...state.items, { product, quantity }]
      }
      localStorage.setItem('cart', JSON.stringify(newItems))
      return { items: newItems }
    })
  },

  removeItem: (productId) => {
    set((state) => {
      const newItems = state.items.filter((i) => i.product.id !== productId)
      localStorage.setItem('cart', JSON.stringify(newItems))
      return { items: newItems }
    })
  },

  updateQuantity: (productId, quantity) => {
    set((state) => {
      const newItems = state.items.map((i) =>
        i.product.id === productId ? { ...i, quantity: Math.max(1, quantity) } : i
      )
      localStorage.setItem('cart', JSON.stringify(newItems))
      return { items: newItems }
    })
  },

  clearCart: () => {
    localStorage.removeItem('cart')
    set({ items: [] })
  },

  totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

  totalAmount: () =>
    get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
}))