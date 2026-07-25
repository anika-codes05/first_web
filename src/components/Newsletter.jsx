import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-ocean-50 via-white to-sand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-ocean-600 to-ocean-800 rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 800 400">
              <circle cx="600" cy="100" r="200" fill="white" />
              <circle cx="100" cy="350" r="150" fill="white" />
              <path d="M0 300 Q200 250 400 300 T800 300 V400 H0Z" fill="white" opacity="0.3" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <span className="text-4xl mb-4 block">&#x1F4E7;</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Get Fresh Deals
            </h2>
            <p className="text-ocean-100 mb-8 text-lg">
              Subscribe to our newsletter for exclusive offers, recipes, and first access to seasonal specials.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-ocean-200 focus:outline-none focus:ring-2 focus:ring-sand-400 focus:border-transparent backdrop-blur-sm"
                required
              />
              <button
                type="submit"
                className="bg-sand-500 hover:bg-sand-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-sand-500/25 hover:shadow-sand-500/40 active:scale-95 whitespace-nowrap"
              >
                {submitted ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>

            <p className="text-xs text-ocean-300 mt-4">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
