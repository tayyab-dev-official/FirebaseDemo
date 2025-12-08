export default function DeliveryInfo() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
              Delivery Information
            </h1>
            <p className="text-lg text-slate-600">
              Everything you need to know about our delivery service and
              process.
            </p>
          </div>

          {/* Delivery Process */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              How Our Delivery Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <div className="flex gap-4 mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Place Your Order
                    </h3>
                    <p className="text-slate-600">
                      Browse our partnered local markets and add items to your
                      cart.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <div className="flex gap-4 mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      We Confirm
                    </h3>
                    <p className="text-slate-600">
                      Our team confirms your order with the market and prepares
                      items.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <div className="flex gap-4 mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Pickup & Quality Check
                    </h3>
                    <p className="text-slate-600">
                      Our delivery partner picks up fresh items and checks
                      quality.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <div className="flex gap-4 mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Fast Delivery
                    </h3>
                    <p className="text-slate-600">
                      Items arrive at your doorstep within hours, fresh and
                      perfect.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Times */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Delivery Times
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-indigo-600 mb-2">
                  ⚡ 2-4 hrs
                </div>
                <p className="text-slate-600 font-semibold">
                  Standard Delivery
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  For most locations during business hours
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-indigo-600 mb-2">
                  🚀 1-2 hrs
                </div>
                <p className="text-slate-600 font-semibold">Express Delivery</p>
                <p className="text-sm text-slate-500 mt-2">
                  Available for selected areas (additional fee applies)
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-indigo-600 mb-2">
                  📅 Next Day
                </div>
                <p className="text-slate-600 font-semibold">
                  Scheduled Delivery
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  Plan ahead with our convenient scheduling option
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Coverage */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Coverage Areas
            </h2>
            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
              <p className="text-slate-600 mb-6">
                We deliver to selected areas in major cities. Enter your postal
                code to check if we deliver to your location.
              </p>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter postal code"
                  className="flex-1 px-4 py-3 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-500 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                />
                <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors">
                  Check
                </button>
              </div>
            </div>
          </div>

          {/* Safety & Quality */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Safety & Quality Assurance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <span className="text-2xl">✅</span> Quality Checked
                </h3>
                <p className="text-slate-600">
                  Every item is inspected for freshness and quality before
                  delivery.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <span className="text-2xl">❄️</span> Proper Handling
                </h3>
                <p className="text-slate-600">
                  Perishables are handled with care and transported in
                  temperature-controlled conditions.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <span className="text-2xl">🛡️</span> Insured Delivery
                </h3>
                <p className="text-slate-600">
                  All deliveries are insured. Damaged items are fully refunded.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <span className="text-2xl">🤝</span> Professional Team
                </h3>
                <p className="text-slate-600">
                  Our trained delivery partners ensure a pleasant delivery
                  experience.
                </p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">
              Questions about delivery?
            </h2>
            <p className="text-indigo-100 mb-6">
              Contact our delivery support team for more information.
            </p>
            <button className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-slate-100 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
