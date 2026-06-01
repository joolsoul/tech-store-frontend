import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import CartItemComponent from '../components/cart/CartItem'
import Button from '../components/ui/Button'

export default function CartPage() {
  const { items, totalAmount, totalItems, clearCart } = useCartStore()

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">Shopping Cart ({totalItems()})</h1>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <Link to="/catalog">
            <Button>Browse Catalog</Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
            {items.map((item) => (
              <CartItemComponent key={item.product.id} {...item} />
            ))}
          </div>

          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={clearCart}>
              Clear Cart
            </Button>
            <div className="text-right">
              <p className="text-2xl font-bold">${totalAmount().toFixed(2)}</p>
              <Link to="/checkout">
                <Button size="lg" className="mt-2">
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  )
}