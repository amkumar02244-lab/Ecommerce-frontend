import { useState, useEffect } from 'react'
import api from '../api/axios'

const STATUS_COLORS = {
  pending: 'border-yellow-200 text-yellow-700 bg-yellow-50/50',
  confirmed: 'border-blue-200 text-blue-700 bg-blue-50/50',
  shipped: 'border-purple-200 text-purple-700 bg-purple-50/50',
  delivered: 'border-green-200 text-green-700 bg-green-50/50',
  cancelled: 'border-red-200 text-red-700 bg-red-50/50'
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/orders').then(res => setOrders(res.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold animate-pulse">Loading orders...</p>
      </div>
    )
  }

  return (
    <div className="bg-cream min-h-screen py-16 px-6">
      <div className="max-w-3xl mx-auto bg-white border border-gray-100 p-8 md:p-10 shadow-sm transition-luxury">
        <p className="text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold mb-2">Riya's Boutique</p>
        <h1 className="text-3xl font-serif-luxury tracking-wide text-gray-900 font-bold mb-8">My Orders</h1>
        
        {orders.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm font-serif-luxury italic text-gray-500 mb-6">You have no order history yet.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map(order => (
              <div key={order.id} className="border border-gray-200 p-6 flex flex-col transition-luxury">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-4">
                  <div>
                    <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold mb-0.5">Order ID</p>
                    <p className="text-xs font-mono text-gray-600 select-all">{order.id}</p>
                  </div>
                  <span className={`text-[9px] uppercase tracking-widest px-3 py-1 font-semibold border ${STATUS_COLORS[order.status]}`}>
                    {order.status}
                  </span>
                </div>

                {/* Items in this order */}
                <div className="space-y-3 py-2">
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-xs text-gray-600">
                      <span className="font-serif-luxury text-sm text-gray-800 font-semibold">
                        {item.product_name} <span className="font-sans text-[10px] text-gray-400 font-normal">× {item.quantity}</span>
                      </span>
                      <span className="font-semibold text-gray-950">
                        ₹{parseInt(item.subtotal).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
                    Placed: {order.created_at?.split('T')[0]}
                  </span>
                  <span className="text-sm font-bold text-gray-900 font-sans-premium">
                    Total: ₹{parseInt(order.total_amount).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}