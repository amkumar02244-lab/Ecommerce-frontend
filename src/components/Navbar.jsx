import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 py-5 flex items-center justify-between sticky top-0 z-50 transition-luxury">
      <Link to="/products" className="text-2xl font-bold tracking-widest text-gray-900 font-serif-luxury hover:opacity-80 transition-opacity">
        RIYA'S BOUTIQUE
      </Link>
      <div className="flex items-center gap-6">
        {user ? (
          <>
            <Link to="/products" className="text-xs uppercase tracking-widest text-gray-600 hover:text-black font-semibold transition-colors">Collection</Link>
            <Link to="/cart" className="text-xs uppercase tracking-widest text-gray-600 hover:text-black font-semibold transition-colors">Bag</Link>
            <Link to="/orders" className="text-xs uppercase tracking-widest text-gray-600 hover:text-black font-semibold transition-colors">Orders</Link>
            {user.role === 'admin' && (
              <div className="flex gap-4 border-l border-gray-200 pl-4">
                <Link to="/admin/users" className="text-xs uppercase tracking-widest text-purple-600 hover:text-purple-800 font-semibold transition-colors">Users</Link>
                <Link to="/admin/products" className="text-xs uppercase tracking-widest text-purple-600 hover:text-purple-800 font-semibold transition-colors">Products Admin</Link>
                <Link to="/admin/orders" className="text-xs uppercase tracking-widest text-purple-600 hover:text-purple-800 font-semibold transition-colors">Orders Admin</Link>
              </div>
            )}
            <span className="text-xs uppercase tracking-widest text-gray-400 font-medium">Hi, {user.first_name}</span>
            <button
              onClick={handleLogout}
              className="text-xs uppercase tracking-widest border border-red-200 text-red-500 px-4 py-1.5 hover:bg-red-50 hover:border-red-400 transition-luxury"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-xs uppercase tracking-widest text-gray-600 hover:text-black font-semibold transition-colors">Login</Link>
            <Link to="/register" className="text-xs uppercase tracking-widest bg-gray-900 text-white px-5 py-2.5 hover:bg-black transition-luxury font-semibold">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}