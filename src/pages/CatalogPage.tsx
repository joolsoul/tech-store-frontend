import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { catalogApi } from '../api/catalog'
import { Product, Category } from '../types'
import ProductGrid from '../components/product/ProductGrid'
import Spinner from '../components/ui/Spinner'
import Button from '../components/ui/Button'

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [search, setSearch] = useState(searchParams.get('q') || '')

  const categoryId = searchParams.get('category')

  useEffect(() => {
    catalogApi.getCategories().then(({ data }) => setCategories(data))
  }, [])

  useEffect(() => {
    setLoading(true)
    const query = searchParams.get('q')

    let promise
    if (query) {
      promise = catalogApi.searchProducts(query, page)
    } else if (categoryId) {
      promise = catalogApi.getProductsByCategory(parseInt(categoryId), page)
    } else {
      promise = catalogApi.getProducts(page)
    }

    promise.then(({ data }) => {
      setProducts(data.content)
      setTotalPages(data.totalPages)
      setLoading(false)
    })
  }, [page, searchParams, categoryId])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(0)
    if (search) {
      setSearchParams({ q: search })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Catalog</h1>

      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <Button type="submit">Search</Button>
      </form>

      <div className="flex gap-2 mb-6 flex-wrap">
        <Button
          variant={!categoryId ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setSearchParams({})}
        >
          All
        </Button>
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={categoryId === cat.id.toString() ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setSearchParams({ category: cat.id.toString() })}
          >
            {cat.name}
          </Button>
        ))}
      </div>

      {loading ? (
        <Spinner size="lg" />
      ) : (
        <>
          <ProductGrid products={products} />
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <Button
                variant="secondary"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </Button>
              <span className="flex items-center px-4 text-gray-600">
                Page {page + 1} of {totalPages}
              </span>
              <Button
                variant="secondary"
                disabled={page >= totalPages - 1}
                onClick={() => setPage(page + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}