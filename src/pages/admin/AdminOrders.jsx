import { useState, useEffect } from 'react'
import api from '../../api/axios'

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800'
}

const STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get('/admin/orders').then(res => setOrders(res.data))
  }, [])

  const updateStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status: newStatus })
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
      setMessage('Status updated!')
      setTimeout(() => setMessage(''), 2000)
    } catch (err) {
      setMessage('Failed to update status')
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">All Orders</h1>
      {message && <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded text-sm">{message}</div>}
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-gray-400">Order {order.id.slice(0, 8)}...</p>
                <p className="text-xs text-gray-400">User: {order.user_id.slice(0, 8)}...</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${STATUS_COLORS[order.status]}`}>
                  {order.status}
                </span>
                <select
                  className="text-xs border border-gray-300 rounded px-2 py-1"
                  value={order.status}
                  onChange={e => updateStatus(order.id, e.target.value)}
                >
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-3 space-y-1">
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between text-sm text-gray-600">
                  <span>{item.product_name} × {item.quantity}</span>
                  <span>₹{item.subtotal}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3 pt-3 border-t border-gray-100">
              <span className="text-xs text-gray-400">{order.created_at?.split('T')[0]}</span>
              <span className="font-bold text-gray-800">Total: ₹{order.total_amount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}