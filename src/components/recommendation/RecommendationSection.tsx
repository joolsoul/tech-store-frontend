import { useEffect, useState } from 'react'
import { useAuthStore } from '../../store/authStore'
import { recommendationsApi } from '../../api/recommendations'
import { catalogApi } from '../../api/catalog'
import { Product, RecommendedProduct } from '../../types'
import ProductCard from '../product/ProductCard'
import Spinner from '../ui/Spinner'

interface RecommendationSectionProps {
  title?: string
  productId?: number
  limit?: number
}

export default function RecommendationSection({
  title = 'Recommended for you',
  productId,
  limit = 4,
}: RecommendationSectionProps) {
  const userId = useAuthStore((s) => s.userId)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true)
      try {
        let recProducts: RecommendedProduct[] = []

        if (productId) {
          const { data } = await recommendationsApi.getSimilar(productId, limit)
          recProducts = data.products
        } else if (userId) {
          const { data } = await recommendationsApi.getForUser(userId, limit)
          recProducts = data.products
        }

        if (recProducts.length > 0) {
          const ids = recProducts.map((p) => p.id)
          const { data } = await catalogApi.getProductsByIds(ids)
          setProducts(data)
        }
      } catch (err) {
        console.error('Failed to fetch recommendations', err)
      } finally {
        setLoading(false)
      }
    }

    fetchRecommendations()
  }, [userId, productId, limit])

  if (loading) return <Spinner />
  if (products.length === 0) return null

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}