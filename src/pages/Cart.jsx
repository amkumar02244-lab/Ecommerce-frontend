import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function Cart() {
  const [cart, setCart] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  useEffect(() => { fetchCart() }, [])

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart')
      setCart(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const removeItem = async (itemId) => {
    try {
      await api.delete(`/cart/remove/${itemId}`)
      fetchCart()
    } catch (err) {
      console.error(err)
    }
  }

  const checkout = async () => {
    try {
      await api.post('/orders/create', { notes: '' })
      setMessage('Your order was placed successfully!')
      setTimeout(() => navigate('/orders'), 2000)
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Checkout failed')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold animate-pulse">Loading bag...</p>
      </div>
    )
  }

  return (
    <div className="bg-cream min-h-screen py-16 px-6">
      <div className="max-w-3xl mx-auto bg-white border border-gray-100 p-8 md:p-10 shadow-sm transition-luxury">
        <p className="text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold mb-2">Riya's Boutique</p>
        <h1 className="text-3xl font-serif-luxury tracking-wide text-gray-900 font-bold mb-8">Shopping Bag</h1>
        
        {message && (
          <div className="mb-6 p-4 bg-gray-900 text-white text-xs uppercase tracking-widest transition-luxury">
            {message}
          </div>
        )}
        
        {!cart || cart.items.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-serif-luxury italic text-gray-500 mb-6">Your shopping bag is empty.</p>
            <button
              onClick={() => navigate('/products')}
              className="bg-gray-900 text-white text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-black transition-luxury font-semibold"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Bag Items list */}
            <div className="divide-y divide-gray-100 mb-8">
              {cart.items.map(item => (
                <div key={item.id} className="py-5 flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-serif-luxury text-base text-gray-900 font-semibold">{item.product_name}</p>
                    <p className="text-xs text-gray-400 font-medium mt-1">
                      ₹{parseInt(item.product_price).toLocaleString('en-IN')} × {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className="text-sm text-gray-900 font-bold font-sans-premium">
                      ₹{parseInt(item.subtotal).toLocaleString('en-IN')}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[10px] uppercase tracking-widest text-red-400 hover:text-red-600 border-b border-transparent hover:border-red-600 pb-0.5 transition-luxury font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Summary details */}
            <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-1">
                  Bag Subtotal ({cart.item_count} items)
                </p>
                <p className="text-2xl font-bold text-gray-900 font-sans-premium">
                  ₹{parseInt(cart.total).toLocaleString('en-IN')}
                </p>
              </div>
              <button
                onClick={checkout}
                className="bg-gray-900 text-white text-xs uppercase tracking-widest px-8 py-4 hover:bg-black transition-luxury font-semibold shadow-sm w-full md:w-auto"
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}