const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Home Chef',
    rating: 5,
    text: "The Atlantic Salmon from OceanFresh is incredible. It's so fresh, it tastes like it was just pulled from the ocean. My family dinners have never been better!",
    avatar: 'SM',
    color: 'bg-ocean-500',
  },
  {
    name: 'Chef Antonio',
    role: 'Restaurant Owner',
    rating: 5,
    text: "As a professional chef, I demand the highest quality seafood. OceanFresh consistently delivers restaurant-grade products that exceed my expectations every time.",
    avatar: 'CA',
    color: 'bg-sand-500',
  },
  {
    name: 'Emily Chen',
    role: 'Food Blogger',
    rating: 5,
    text: "I've tried many seafood delivery services, but OceanFresh is on another level. The king crab legs were absolutely divine - sweet, tender, and perfectly packed.",
    avatar: 'EC',
    color: 'bg-coral-500',
  },
  {
    name: 'James Wilson',
    role: 'Regular Customer',
    rating: 5,
    text: "Been ordering weekly for 3 years now. The quality never drops. Their same-day delivery means I always have fresh fish for my weekend grilling sessions.",
    avatar: 'JW',
    color: 'bg-emerald-500',
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-coral-500 bg-coral-500/10 px-4 py-1.5 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="text-ocean-600">Customers</span> Say
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gray-50 hover:bg-white rounded-2xl p-6 border border-gray-100 hover:border-ocean-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-sand-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">"{t.text}"</p>

              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center text-white text-sm font-bold`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
