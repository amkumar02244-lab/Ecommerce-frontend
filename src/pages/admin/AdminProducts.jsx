import { useState, useEffect } from 'react'
import api from '../../api/axios'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', category: '', brand: '', sku: '' })
  const [message, setMessage] = useState('')
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { fetchProducts() }, [])

  const fetchProducts = () => {
    api.get('/products/').then(res => setProducts(res.data))
  }

  const createProduct = async (e) => {
    e.preventDefault()
    try {
      await api.post('/products/', { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) })
      setMessage('Product created!')
      setShowForm(false)
      setForm({ name: '', description: '', price: '', stock: '', category: '', brand: '', sku: '' })
      fetchProducts()
      setTimeout(() => setMessage(''), 2000)
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Failed to create')
    }
  }

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await api.delete(`/products/${id}`)
      fetchProducts()
      setMessage('Product deleted!')
      setTimeout(() => setMessage(''), 2000)
    } catch (err) {
      setMessage('Failed to delete')
    }
  }

  const toggleProduct = async (id, isActive) => {
    try {
      await api.put(`/products/${id}/toggle?is_active=${!isActive}`)
      fetchProducts()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Manage Products</h1>
        <button onClick={() => setShowForm(!showForm)} className="bg-indigo-600 text-white px-4 py-2 rounded text-sm hover:bg-indigo-700">
          {showForm ? 'Cancel' : '+ Add Product'}
        </button>
      </div>
      {message && <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded text-sm">{message}</div>}
      {showForm && (
        <form onSubmit={createProduct} className="bg-white border border-gray-200 rounded-lg p-4 mb-6 grid grid-cols-2 gap-3">
          {[['name', 'Name'], ['description', 'Description'], ['price', 'Price'], ['stock', 'Stock'], ['category', 'Category'], ['brand', 'Brand'], ['sku', 'SKU']].map(([field, label]) => (
            <div key={field} className={field === 'description' ? 'col-span-2' : ''}>
              <label className="block text-xs text-gray-500 mb-1">{label}</label>
              <input
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={form[field]}
                onChange={e => setForm({ ...form, [field]: e.target.value })}
                required={['name', 'description', 'price', 'stock', 'category'].includes(field)}
              />
            </div>
          ))}
          <div className="col-span-2">
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded text-sm hover:bg-green-700">Create Product</button>
          </div>
        </form>
      )}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left p-3 text-gray-600">Name</th>
              <th className="text-left p-3 text-gray-600">Price</th>
              <th className="text-left p-3 text-gray-600">Stock</th>
              <th className="text-left p-3 text-gray-600">Category</th>
              <th className="text-left p-3 text-gray-600">Status</th>
              <th className="text-left p-3 text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3">₹{p.price}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3 text-gray-500">{p.category}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded text-xs ${p.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {p.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="p-3 flex gap-2">
                  <button onClick={() => toggleProduct(p.id, p.is_active)} className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded hover:bg-yellow-200">
                    {p.is_active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button onClick={() => deleteProduct(p.id)} className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}