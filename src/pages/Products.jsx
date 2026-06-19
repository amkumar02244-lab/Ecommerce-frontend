import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

const CATEGORIES = ['All', 'Ethnic Wear', 'Western Wear', 'Handbags', 'Footwear', 'Jewelry & Accessories']

export default function Products() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products/')
      setProducts(res.data)
    } catch (err) {
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (productId) => {
    if (!user) {
      navigate('/login')
      return
    }
    try {
      await api.post('/cart/add', { product_id: productId, quantity: 1 })
      setMessage('Added to bag successfully!')
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Failed to add item')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  // Filter products locally for instantaneous real-time updates
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase()) ||
                          p.brand.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const scrollToCollection = () => {
    document.getElementById('collection-view')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="bg-cream min-h-screen">
      {/* Editorial Hero Banner */}
      <div className="relative h-[480px] w-full overflow-hidden bg-zinc-900 flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80" 
            alt="Riya's Boutique Banner" 
            className="w-full h-full object-cover opacity-50 scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10"></div>
        
        <div className="relative max-w-6xl mx-auto px-8 z-20 text-white">
          <p className="text-xs uppercase tracking-[0.25em] text-champagne font-semibold font-sans-premium">The Summer Collection 2026</p>
          <h1 className="text-5xl md:text-7xl font-serif-luxury tracking-wide mt-3 mb-4 max-w-2xl font-light">
            Curated Luxury for the Modern Woman
          </h1>
          <p className="text-sm md:text-base font-light text-gray-300 max-w-lg leading-relaxed mb-8">
            Experience hand-selected designer apparel, heritage handwoven silks, and luxury accessories crafted to celebrate timeless elegance.
          </p>
          <button 
            onClick={scrollToCollection}
            className="bg-white text-black text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-champagne hover:text-black transition-luxury font-semibold shadow-sm"
          >
            Explore Collection
          </button>
        </div>
      </div>

      {/* Main Grid & Filtering Section */}
      <div id="collection-view" className="max-w-6xl mx-auto px-6 py-12 scroll-mt-20">
        
        {/* Messages */}
        {message && (
          <div className="fixed bottom-6 right-6 p-4 bg-gray-900 text-white text-xs uppercase tracking-widest shadow-2xl z-50 transition-luxury">
            {message}
          </div>
        )}

        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-200 pb-6 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs uppercase tracking-widest py-2 font-semibold border-b-2 transition-luxury ${
                  activeCategory === cat 
                    ? 'border-gray-900 text-gray-900' 
                    : 'border-transparent text-gray-400 hover:text-gray-900'
                }`}
              >
                {cat === 'All' ? 'All Pieces' : cat}
              </button>
            ))}
          </div>

          {/* Minimalist Search Bar */}
          <div className="relative w-full md:w-64">
            <input
              className="w-full bg-transparent border-b border-gray-300 focus:border-gray-900 py-1.5 text-xs focus:outline-none tracking-wide text-gray-800 transition-luxury"
              placeholder="SEARCH COLLECTION..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span className="absolute right-0 top-2 text-xs text-gray-400">🔍</span>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold animate-pulse">Loading Collection...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-sm font-serif-luxury italic text-gray-500">No pieces found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map(p => (
              <div key={p.id} className="flex flex-col group">
                {/* Image Container with portrait aspect ratio */}
                <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-50 relative transition-luxury">
                  {p.image_url ? (
                    <img 
                      src={p.image_url} 
                      alt={p.name} 
                      className="w-full h-full object-cover transition-all duration-[800ms] group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl bg-gray-100">🛍️</div>
                  )}
                  
                  {/* Status Overlay */}
                  {parseInt(p.stock) === 0 ? (
                    <span className="absolute top-3 left-3 bg-black text-white text-[9px] uppercase tracking-widest px-2.5 py-1 font-semibold">
                      Sold Out
                    </span>
                  ) : parseInt(p.stock) <= 5 ? (
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-[9px] uppercase tracking-widest px-2.5 py-1 font-semibold">
                      Few Left
                    </span>
                  ) : null}
                </div>

                {/* Details */}
                <div className="mt-4 flex flex-col flex-grow">
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1">
                    {p.brand}
                  </span>
                  <h3 className="text-sm font-serif-luxury tracking-wide text-gray-800 group-hover:text-black font-semibold transition-colors line-clamp-1">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-gray-400 mt-1 line-clamp-2 leading-relaxed min-h-[32px]">
                    {p.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-3">
                    <span className="text-xs text-gray-900 font-bold font-sans-premium">
                      ₹{parseInt(p.price).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                      In Stock
                    </span>
                  </div>

                  {/* Add to Cart button */}
                  <button
                    onClick={() => addToCart(p.id)}
                    disabled={parseInt(p.stock) === 0}
                    className="w-full bg-gray-900 text-white text-xs uppercase tracking-widest py-3 mt-4 hover:bg-black transition-luxury font-semibold disabled:opacity-50"
                  >
                    {parseInt(p.stock) === 0 ? 'Out of Stock' : 'Add to Bag'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}