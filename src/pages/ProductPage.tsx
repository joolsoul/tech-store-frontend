import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { catalogApi } from '../api/catalog'
import { userApi } from '../api/user'
import { Product } from '../types'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'
import RecommendationSection from '../components/recommendation/RecommendationSection'
import Button from '../components/ui/Button'
import Spinner from '../components/ui/Spinner'

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((s) => s.addItem)
  const userId = useAuthStore((s) => s.userId)

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    catalogApi.getProductBySlug(slug).then(({ data }) => {
      setProduct(data)
      setLoading(false)

      // Track view
      if (userId) {
        userApi.trackView(userId, data.id).catch(() => {})
      }
    })
  }, [slug, userId])

  if (loading) return <Spinner size="lg" />
  if (!product) return <p className="text-center text-gray-500">Product not found</p>

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="object-cover w-full h-full rounded-xl" />
          ) : (
            <span className="text-8xl">📱</span>
          )}
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-400">★</span>
            <span className="text-gray-600">
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-gray-900">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
                <span className="bg-red-100 text-red-700 text-sm font-medium px-2 py-1 rounded">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-gray-500">SKU: {product.sku}</span>
          </div>

          <p className={`text-sm mb-6 ${product.stockQuantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.stockQuantity > 0 ? `In stock (${product.stockQuantity})` : 'Out of stock'}
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 hover:bg-gray-100"
              >
                −
              </button>
              <span className="px-4 py-2 font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 hover:bg-gray-100"
              >
                +
              </button>
            </div>
            <Button
              size="lg"
              onClick={() => addItem(product, quantity)}
              disabled={product.stockQuantity === 0}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>

      <RecommendationSection
        title="Similar Products"
        productId={product.id}
        limit={4}
      />
    </div>
  )
}