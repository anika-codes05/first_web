export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-ocean-800 via-ocean-700 to-ocean-900">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1440 900" fill="none">
            <circle cx="200" cy="300" r="150" fill="white" opacity="0.05" />
            <circle cx="1200" cy="200" r="200" fill="white" opacity="0.04" />
            <circle cx="800" cy="600" r="180" fill="white" opacity="0.03" />
            <path d="M0 700 Q360 600 720 700 T1440 700 V900 H0Z" fill="white" opacity="0.05" />
            <path d="M0 750 Q360 650 720 750 T1440 750 V900 H0Z" fill="white" opacity="0.08" />
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-sand-400 rounded-full animate-pulse" />
            <span className="text-sm text-ocean-100 font-medium">Fresh catch daily from local waters</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Ocean to Table,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sand-300 to-sand-500">
              Always Fresh
            </span>
          </h1>

          <p className="text-lg text-ocean-200 mb-8 max-w-lg leading-relaxed">
            Premium quality seafood delivered straight from the ocean to your kitchen.
            Sustainable fishing, unbeatable freshness, and flavors that transport you to the coast.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 bg-sand-500 hover:bg-sand-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-sand-500/25 hover:shadow-sand-500/40 hover:-translate-y-0.5"
            >
              Shop Fresh Fish
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-all duration-200 hover:-translate-y-0.5"
            >
              Learn More
            </a>
          </div>

          <div className="flex items-center gap-8 mt-12">
            <div>
              <p className="text-3xl font-bold text-white">200+</p>
              <p className="text-sm text-ocean-300">Fish Varieties</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div>
              <p className="text-3xl font-bold text-white">50K+</p>
              <p className="text-sm text-ocean-300">Happy Customers</p>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div>
              <p className="text-3xl font-bold text-white">15+</p>
              <p className="text-sm text-ocean-300">Years Experience</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block opacity-20">
        <svg className="w-96 h-96 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      </div>
    </section>
  )
}
