const products = [
  {
    name: 'Atlantic Salmon',
    price: 24.99,
    weight: 'per lb',
    tag: 'Best Seller',
    tagColor: 'bg-coral-500',
    emoji: '\u{1F41F}',
    desc: 'Wild-caught, rich in omega-3, perfect for grilling',
    rating: 4.9,
    reviews: 234,
  },
  {
    name: 'Bluefin Tuna',
    price: 39.99,
    weight: 'per lb',
    tag: 'Premium',
    tagColor: 'bg-ocean-600',
    emoji: '\u{1F42F}',
    desc: 'Sushi-grade, deep ocean flavor, sustainably sourced',
    rating: 4.8,
    reviews: 189,
  },
  {
    name: 'King Crab Legs',
    price: 54.99,
    weight: 'per lb',
    tag: 'Seasonal',
    tagColor: 'bg-sand-500',
    emoji: '\u{1F980}',
    desc: 'Alaskan king crab, sweet and tender meat',
    rating: 5.0,
    reviews: 312,
  },
  {
    name: 'Jumbo Shrimp',
    price: 18.99,
    weight: 'per lb',
    tag: 'Popular',
    tagColor: 'bg-emerald-500',
    emoji: '\u{1F990}',
    desc: 'Fresh jumbo shrimp, deveined and ready to cook',
    rating: 4.7,
    reviews: 156,
  },
  {
    name: 'Lobster Tail',
    price: 44.99,
    weight: 'each',
    tag: 'Luxury',
    tagColor: 'bg-purple-500',
    emoji: '\u{1F99E}',
    desc: 'Cold-water lobster tails, succulent and buttery',
    rating: 4.9,
    reviews: 278,
  },
  {
    name: 'Fresh Cod Fillet',
    price: 15.99,
    weight: 'per lb',
    tag: 'Value',
    tagColor: 'bg-teal-500',
    emoji: '\u{1F420}',
    desc: 'Mild white fish, flaky texture, great for fish & chips',
    rating: 4.6,
    reviews: 143,
  },
]

export default function FeaturedProducts() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-ocean-600 bg-ocean-50 px-4 py-1.5 rounded-full mb-4">
            Our Selection
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="text-ocean-600">Fresh Catch</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Handpicked selection of the finest seafood, sourced daily from sustainable fisheries
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-1"
            >
              <div className="relative h-48 bg-gradient-to-br from-ocean-50 to-ocean-100 flex items-center justify-center">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                  {product.emoji}
                </span>
                <span
                  className={`absolute top-4 left-4 ${product.tagColor} text-white text-xs font-bold px-3 py-1 rounded-full`}
                >
                  {product.tag}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-sand-400' : 'text-gray-200'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-sm text-gray-400 ml-1">({product.reviews})</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{product.desc}</p>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-ocean-700">${product.price}</span>
                    <span className="text-sm text-gray-400 ml-1">/ {product.weight}</span>
                  </div>
                  <button className="bg-ocean-600 hover:bg-ocean-700 text-white p-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-ocean-600/25 active:scale-95">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-ocean-600 hover:text-ocean-700 font-semibold transition-colors"
          >
            View All Products
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
