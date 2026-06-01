import { useEffect, useState } from 'react'
import { catalogApi } from '../api/catalog'
import { Product } from '../types'
import ProductGrid from '../components/product/ProductGrid'
import RecommendationSection from '../components/recommendation/RecommendationSection'
import Spinner from '../components/ui/Spinner'

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    catalogApi.getProducts(0, 8).then(({ data }) => {
      setProducts(data.content)
      setLoading(false)
    })
  }, [])

  if (loading) return <Spinner size="lg" />

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to TechStore
        </h1>
        <p className="text-lg text-gray-600">
          Discover the latest smartphones and tech gadgets
        </p>
      </div>

      <ProductGrid products={products} title="Featured Products" />
      <RecommendationSection title="Recommended for you" limit={4} />
    </div>
  )
}