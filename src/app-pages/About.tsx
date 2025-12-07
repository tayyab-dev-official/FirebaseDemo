export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50/50 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 left-10 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              <span className="text-slate-900">About </span>
              <span className="bg-gradient-to-r from-indigo-600 to-indigo-700 bg-clip-text text-transparent">
                Revealian
              </span>
            </h1>
            <p className="text-xl text-slate-600">
              Transforming local commerce one delivery at a time
            </p>
          </div>

          <div className="space-y-6 text-slate-700">
            <p className="text-lg leading-relaxed">
              Revealian was founded with a simple mission: to bridge the gap
              between local markets and modern convenience. We believe in
              supporting neighborhood businesses while providing customers with
              fresh, quality products at fair prices.
            </p>

            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Our Vision
              </h2>
              <p className="text-base leading-relaxed">
                A world where local markets thrive by embracing technology,
                where communities support their neighbors, and where everyone
                benefits from fair pricing and direct connections.
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                How We Work
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 font-bold text-lg mt-1">
                    1.
                  </span>
                  <span>
                    Browse products from local markets in your neighborhood
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 font-bold text-lg mt-1">
                    2.
                  </span>
                  <span>Place your order with our simple platform</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 font-bold text-lg mt-1">
                    3.
                  </span>
                  <span>
                    Our delivery team picks fresh items from the market
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 font-bold text-lg mt-1">
                    4.
                  </span>
                  <span>Receive your order within hours at your doorstep</span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600 mb-2">
                  500+
                </div>
                <p className="text-slate-600">Happy Customers</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600 mb-2">
                  50+
                </div>
                <p className="text-slate-600">Local Markets</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600 mb-2">
                  2hrs
                </div>
                <p className="text-slate-600">Average Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
