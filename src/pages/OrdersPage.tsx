import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { ordersApi } from '../api/orders'
import { Order } from '../types'
import Spinner from '../components/ui/Spinner'

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  PROCESSING: 'bg-purple-100 text-purple-800',
  SHIPPED: 'bg-indigo-100 text-indigo-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
}

export default function OrdersPage() {
  const userId = useAuthStore((s) => s.userId)
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId) return
    ordersApi.getUserOrders(userId).then(({ data }) => {
      setOrders(data.content)
      setLoading(false)
    })
  }, [userId])

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500 mt-12">No orders yet</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="font-semibold text-gray-900">Order #{order.id}</span>
                  <span className="ml-3 text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-gray-100'}`}>
                  {order.status}
                </span>
              </div>

              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                  <span className="text-gray-700">
                    {item.productName} × {item.quantity}
                  </span>
                  <span className="text-gray-900">${item.subtotal.toFixed(2)}</span>
                </div>
              ))}

              <div className="flex justify-between mt-4 pt-2 border-t">
                <span className="font-medium">Total</span>
                <span className="font-bold">${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}