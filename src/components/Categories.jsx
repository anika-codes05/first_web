const categories = [
  {
    name: 'Fresh Fish',
    emoji: '\u{1F41F}',
    count: 45,
    desc: 'Daily catch from local waters',
    bg: 'from-ocean-500 to-ocean-600',
  },
  {
    name: 'Shellfish',
    emoji: '\u{1F990}',
    count: 28,
    desc: 'Prawns, mussels & oysters',
    bg: 'from-emerald-500 to-emerald-600',
  },
  {
    name: 'Crustaceans',
    emoji: '\u{1F980}',
    count: 18,
    desc: 'Crab, lobster & crayfish',
    bg: 'from-coral-500 to-coral-600',
  },
  {
    name: 'Smoked Fish',
    emoji: '\u{1F525}',
    count: 22,
    desc: 'Artisanal smoked delicacies',
    bg: 'from-sand-500 to-sand-600',
  },
  {
    name: 'Frozen',
    emoji: '\u{2744}\uFE0F',
    count: 55,
    desc: 'Flash-frozen, locks in flavor',
    bg: 'from-sky-500 to-sky-600',
  },
  {
    name: 'Sushi Grade',
    emoji: '\u{1F363}',
    count: 15,
    desc: 'Premium sashimi quality',
    bg: 'from-purple-500 to-purple-600',
  },
]

export default function Categories() {
  return (
    <section id="categories" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-sand-600 bg-sand-50 px-4 py-1.5 rounded-full mb-4">
            Browse By Type
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Shop by <span className="text-ocean-600">Category</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            From freshwater favorites to exotic ocean delicacies, find exactly what you need
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#"
              className={`group relative bg-gradient-to-br ${cat.bg} rounded-2xl p-6 text-center text-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden`}
            >
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              <div className="relative z-10">
                <span className="text-4xl lg:text-5xl block mb-3 group-hover:scale-110 transition-transform duration-300">
                  {cat.emoji}
                </span>
                <h3 className="font-bold text-sm lg:text-base mb-1">{cat.name}</h3>
                <p className="text-xs text-white/70 mb-2 hidden sm:block">{cat.desc}</p>
                <span className="inline-block bg-white/20 text-xs font-medium px-2.5 py-1 rounded-full">
                  {cat.count} items
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
