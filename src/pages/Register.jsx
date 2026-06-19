import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'

export default function Register() {
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', password: '', phone: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await api.post('/auth/register', form)
      setSuccess('Your account was created successfully! Redirecting to login...')
      setTimeout(() => navigate('/login'), 2000)
    } catch (err) {
      const detail = err.response?.data?.detail
      if (Array.isArray(detail)) {
        setError(detail.map(d => `${d.loc[d.loc.length - 1]}: ${d.msg}`).join(', '))
      } else {
        setError(detail || 'Registration failed')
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
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80" 
          alt="Luxury fashion showroom" 
          className="absolute inset-0 w-full h-full object-cover opacity-75 scale-100 hover:scale-105 transition-luxury"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
        <div className="absolute bottom-12 left-12 right-12 z-20 text-white">
          <p className="text-xs uppercase tracking-widest text-champagne font-semibold font-sans-premium mb-2">Riya's Boutique</p>
          <p className="text-3xl font-serif-luxury tracking-wide font-light">"Simplicity is the keynote of all true elegance."</p>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-2 font-medium">— Coco Chanel</p>
        </div>
      </div>

      {/* Right Column: Clean Minimalist Register Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-cream">
        <div className="w-full max-w-md bg-white border border-gray-100 p-10 shadow-sm transition-luxury">
          <p className="text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold mb-2">Join Riya's Boutique</p>
          <h1 className="text-3xl font-serif-luxury tracking-wide text-gray-900 font-bold mb-8">Register</h1>
          
          {error && (
            <p className="text-red-600 text-xs uppercase tracking-wider mb-6 bg-red-50 p-4 border border-red-100">
              {error}
            </p>
          )}
          {success && (
            <p className="text-green-600 text-xs uppercase tracking-wider mb-6 bg-green-50 p-4 border border-green-100">
              {success}
            </p>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2">First Name</label>
                <input
                  className="w-full border-b border-gray-200 focus:border-gray-900 py-2 text-xs focus:outline-none tracking-wide text-gray-800 transition-luxury"
                  placeholder="FIRST NAME..."
                  value={form.first_name}
                  onChange={e => setForm({ ...form, first_name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2">Last Name</label>
                <input
                  className="w-full border-b border-gray-200 focus:border-gray-900 py-2 text-xs focus:outline-none tracking-wide text-gray-800 transition-luxury"
                  placeholder="LAST NAME..."
                  value={form.last_name}
                  onChange={e => setForm({ ...form, last_name: e.target.value })}
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2">Email Address</label>
              <input
                type="email"
                className="w-full border-b border-gray-200 focus:border-gray-900 py-2 text-xs focus:outline-none tracking-wide text-gray-800 transition-luxury"
                placeholder="EMAIL ADDRESS..."
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2">Password (min. 6 chars)</label>
              <input
                type="password"
                className="w-full border-b border-gray-200 focus:border-gray-900 py-2 text-xs focus:outline-none tracking-wide text-gray-800 transition-luxury"
                placeholder="CREATE PASSWORD..."
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-2">Phone Number</label>
              <input
                className="w-full border-b border-gray-200 focus:border-gray-900 py-2 text-xs focus:outline-none tracking-wide text-gray-800 transition-luxury"
                placeholder="PHONE NUMBER..."
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-900 text-white text-xs uppercase tracking-widest py-3.5 mt-6 hover:bg-black transition-luxury font-semibold disabled:opacity-50"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
          
          <p className="text-xs text-gray-400 mt-8 text-center uppercase tracking-widest font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-black underline font-semibold hover:opacity-80 transition-opacity">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}