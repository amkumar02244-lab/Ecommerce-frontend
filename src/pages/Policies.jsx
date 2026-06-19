import { useState } from 'react'

const POLICY_SECTIONS = [
  {
    id: 'returns',
    title: 'Returns & Refunds',
    content: (
      <div className="space-y-6">
        <p className="text-sm text-gray-600 leading-relaxed">
          At Riya’s Boutique, we take immense pride in the craftsmanship of our designer couture and curated accessories. If you are not completely satisfied with your purchase, we are here to assist you with our return process.
        </p>
        <div>
          <h3 className="font-serif-luxury text-lg text-gray-950 font-semibold mb-2">1. Return Window</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            We accept return requests for eligible items within <strong>7 days</strong> of delivery. The item must be in its original, unworn, unwashed condition with all designer tags and packaging intact.
          </p>
        </div>
        <div>
          <h3 className="font-serif-luxury text-lg text-gray-950 font-semibold mb-2">2. Non-Returnable Items</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Due to their bespoke nature and hygiene standards, custom-tailored apparel, altered pieces, and intimate jewelry/accessories are not eligible for returns.
          </p>
        </div>
        <div>
          <h3 className="font-serif-luxury text-lg text-gray-950 font-semibold mb-2">3. Refunds Processing</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Once your return is received and inspected at our warehouse, we will notify you of its status. Approved refunds will be credited back to your original payment method within <strong>5 to 7 business days</strong>.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'shipping',
    title: 'Shipping & Delivery',
    content: (
      <div className="space-y-6">
        <p className="text-sm text-gray-600 leading-relaxed">
          Each order from Riya’s Boutique is packaged with care in our gold-embossed signature box to ensure it reaches you in pristine condition. We partner with India’s leading premium logistics carriers.
        </p>
        <div>
          <h3 className="font-serif-luxury text-lg text-gray-950 font-semibold mb-2">1. Shipping Charges</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            We offer complimentary standard shipping across India on all orders above <strong>₹5,000</strong>. For orders below ₹5,000, a flat shipping and handling fee of <strong>₹150</strong> will be applied at checkout.
          </p>
        </div>
        <div>
          <h3 className="font-serif-luxury text-lg text-gray-950 font-semibold mb-2">2. Delivery Timelines</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            Metro cities typically receive deliveries within <strong>2 to 4 business days</strong>. For rest of India, please allow <strong>4 to 7 business days</strong>. Hand-embroidered or bespoke bridal wear may require custom timelines as indicated on the product page.
          </p>
        </div>
        <div>
          <h3 className="font-serif-luxury text-lg text-gray-950 font-semibold mb-2">3. Shipment Tracking</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            A shipping confirmation email containing a tracking link will be sent to you as soon as your courier package is dispatched from our boutique studio.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'privacy',
    title: 'Terms & Privacy',
    content: (
      <div className="space-y-6">
        <p className="text-sm text-gray-600 leading-relaxed">
          Riya's Boutique respects your privacy and is committed to protecting your personal data. This policy details how we handle user information upon visiting our storefront.
        </p>
        <div>
          <h3 className="font-serif-luxury text-lg text-gray-950 font-semibold mb-2">1. Secure Transactions</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            All credit cards, debit cards, and net banking transactions are processed through encrypted 256-bit SSL secure payment gateways. We never store your payment credentials on our servers.
          </p>
        </div>
        <div>
          <h3 className="font-serif-luxury text-lg text-gray-950 font-semibold mb-2">2. Information Collection</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            We only collect standard credentials (name, email, shipping address, and phone number) required to process and ship your orders or provide account access.
          </p>
        </div>
        <div>
          <h3 className="font-serif-luxury text-lg text-gray-950 font-semibold mb-2">3. Cookies Usage</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            We employ basic browser cookies to save local sessions (such as keeping items in your bag or remembering your account preferences) to facilitate a smooth shopping experience.
          </p>
        </div>
      </div>
    )
  }
]

export default function Policies() {
  const [activeTab, setActiveTab] = useState('returns')

  const activeSection = POLICY_SECTIONS.find(sec => sec.id === activeTab)

  return (
    <div className="bg-cream min-h-screen py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white border border-gray-100 p-8 md:p-12 shadow-sm transition-luxury">
        <p className="text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold mb-2">Customer Care</p>
        <h1 className="text-4xl font-serif-luxury tracking-wide text-gray-900 font-bold mb-8">Boutique Policies</h1>
        
        {/* Policy Tab selection */}
        <div className="flex border-b border-gray-100 mb-10 gap-8">
          {POLICY_SECTIONS.map(sec => (
            <button
              key={sec.id}
              onClick={() => setActiveTab(sec.id)}
              className={`text-xs uppercase tracking-widest pb-3 font-semibold border-b-2 transition-luxury ${
                activeTab === sec.id 
                  ? 'border-gray-900 text-gray-900' 
                  : 'border-transparent text-gray-400 hover:text-gray-900'
              }`}
            >
              {sec.title}
            </button>
          ))}
        </div>
        
        {/* Render selected policy block */}
        <div className="bg-zinc-50/50 p-6 md:p-8 border border-gray-100 transition-luxury">
          {activeSection?.content}
        </div>
      </div>
    </div>
  )
}
