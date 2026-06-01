import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'
import { ordersApi } from '../api/orders'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCartStore()
  const userId = useAuthStore((s) => s.userId)
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const navigate = useNavigate()
  const orderPlaced = useRef(false)

  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (orderPlaced.current) return
    if (!isAuthenticated) {
      navigate('/login')
    } else if (items.length === 0) {
      navigate('/catalog')
    }
  }, [isAuthenticated, items.length, navigate])

  if (!isAuthenticated || (items.length === 0 && !orderPlaced.current)) {
    return null
  }

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userId) return

    setLoading(true)
    setError('')

    try {
      await ordersApi.create({
        userId,
        items: items.map((i) => ({
          productId: i.product.id,
          productName: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
        })),
        shippingAddress: address,
        notes,
      })

      orderPlaced.current = true
      clearCart()
      navigate('/orders')
    } catch {
      setError('Failed to create order')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">Checkout</h1>

      <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
        <h2 className="font-semibold mb-4">Order Summary</h2>
        {items.map((item) => (
          <div key={item.product.id} className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-700">
              {item.product.name} × {item.quantity}
            </span>
            <span className="font-medium">
              ${(item.product.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
        <div className="flex justify-between pt-4 text-lg font-bold">
          <span>Total</span>
          <span>${totalAmount().toFixed(2)}</span>
        </div>
      </div>

      <form onSubmit={handleOrder} className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</div>
        )}
        <Input
          label="Shipping Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          placeholder="Enter your shipping address"
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            placeholder="Any special instructions?"
          />
        </div>
        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Place Order — ${totalAmount().toFixed(2)}
        </Button>
      </form>
    </div>
  )
}