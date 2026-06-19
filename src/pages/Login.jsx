import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/auth/login', form)
      login(res.data.user, res.data.access_token)
      navigate('/products')
    } catch (err) {
      const detail = err.response?.data?.detail
      if (Array.isArray(detail)) {
        setError(detail.map(d => `${d.loc[d.loc.length - 1]}: ${d.msg}`).join(', '))
      } else {
        setError(detail || 'Login failed')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col md:flex-row">
      {/* Left Column: High-Fashion Editorial Image */}
      <div className="hidden md:block md:w-1/2 relative bg-zinc-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80" 
          alt="Luxury fashion model" 
          className="absolute inset-0 w-full h-full object-cover opacity-70 scale-100 hover:scale-105 transition-luxury"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
        <div className="absolute bottom-12 left-12 right-12 z-20 text-white">
          <p className="text-xs uppercase tracking-widest text-champagne font-semibold font-sans-premium mb-2">Riya's Boutique</p>
          <p className="text-3xl font-serif-luxury tracking-wide font-light">"Elegance is the only beauty that never fades."</p>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-2 font-medium">— Audrey Hepburn</p>
        </div>
      </div>

      {/* Right Column: Clean Minimalist Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-cream">
        <div className="w-full max-w-md bg-white border border-gray-100 p-10 md:p-12 shadow-sm transition-luxury">
          <p className="text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold mb-2">Welcome Back</p>
          <h1 className="text-3xl font-serif-luxury tracking-wide text-gray-900 font-bold mb-8">Sign In</h1>
          
          {error && (
            <p className="text-red-600 text-xs uppercase tracking-wider mb-6 bg-red-50 p-4 border border-red-100">
              {error}
            </p>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2">Email Address</label>
              <input
                type="email"
                className="w-full border-b border-gray-200 focus:border-gray-900 py-2.5 text-xs focus:outline-none tracking-wide text-gray-800 transition-luxury"
                placeholder="ENTER YOUR EMAIL..."
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2">Password</label>
              <input
                type="password"
                className="w-full border-b border-gray-200 focus:border-gray-900 py-2.5 text-xs focus:outline-none tracking-wide text-gray-800 transition-luxury"
                placeholder="ENTER YOUR PASSWORD..."
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-900 text-white text-xs uppercase tracking-widest py-3.5 mt-6 hover:bg-black transition-luxury font-semibold disabled:opacity-50"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
          
          <p className="text-xs text-gray-400 mt-8 text-center uppercase tracking-widest font-medium">
            New to Riya's Boutique?{' '}
            <Link to="/register" className="text-black underline font-semibold hover:opacity-80 transition-opacity">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}