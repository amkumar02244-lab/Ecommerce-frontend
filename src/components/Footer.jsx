import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 mt-auto transition-luxury font-sans-premium">
      <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {/* Left Column: Brand Statement */}
        <div className="space-y-4">
          <Link to="/products" className="text-xl font-bold tracking-widest text-gray-900 font-serif-luxury uppercase">
            RIYA'S BOUTIQUE
          </Link>
          <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
            Experience hand-selected, premium couture, designed for the modern woman who values craftsmanship and luxury.
          </p>
        </div>

        {/* Center Column: Quick Navigation Links */}
        <div className="space-y-3">
          <h4 className="text-[10px] uppercase tracking-widest text-gray-950 font-bold">Quick Links</h4>
          <ul className="space-y-2 text-xs text-gray-500">
            <li>
              <Link to="/products" className="hover:text-black transition-colors">The Collection</Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-black transition-colors">Shopping Bag</Link>
            </li>
            <li>
              <Link to="/orders" className="hover:text-black transition-colors">Order Tracking</Link>
            </li>
          </ul>
        </div>

        {/* Right Column: Policies & Help */}
        <div className="space-y-3">
          <h4 className="text-[10px] uppercase tracking-widest text-gray-950 font-bold">Customer Services</h4>
          <ul className="space-y-2 text-xs text-gray-500">
            <li>
              <Link to="/policies" className="hover:text-black transition-colors">Returns & Refunds</Link>
            </li>
            <li>
              <Link to="/policies" className="hover:text-black transition-colors">Shipping & Delivery</Link>
            </li>
            <li>
              <Link to="/policies" className="hover:text-black transition-colors">Privacy & Terms</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto px-8 border-t border-gray-50 pt-8 flex flex-col md:flex-row items-center justify-between text-center gap-4">
        <p className="text-[10px] uppercase tracking-widest text-gray-400">
          © {new Date().getFullYear()} Riya's Boutique. All rights reserved.
        </p>
        <div className="flex gap-4 text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
          <a href="#" className="hover:text-black transition-colors">Instagram</a>
          <a href="#" className="hover:text-black transition-colors">Pinterest</a>
          <a href="#" className="hover:text-black transition-colors">Facebook</a>
        </div>
      </div>
    </footer>
  )
}
