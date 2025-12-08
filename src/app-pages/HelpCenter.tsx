export default function HelpCenter() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
              Help Center
            </h1>
            <p className="text-lg text-slate-600">
              Find answers to common questions about using Revealian.
            </p>
          </div>

          {/* Search Bar */}
          <div>
            <input
              type="text"
              placeholder="Search for help..."
              className="w-full px-6 py-4 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all"
            />
          </div>

          {/* FAQ Categories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Getting Started */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <span className="text-2xl">🚀</span> Getting Started
              </h2>
              <div className="space-y-3">
                <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                  <h3 className="font-semibold text-slate-900 mb-2">
                    How do I create an account?
                  </h3>
                  <p className="text-sm text-slate-600">
                    Sign up with your email or phone number. Verify your
                    information and you're ready to start shopping.
                  </p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                  <h3 className="font-semibold text-slate-900 mb-2">
                    How do I place an order?
                  </h3>
                  <p className="text-sm text-slate-600">
                    Browse products, add items to cart, checkout with your
                    preferred payment method, and wait for delivery.
                  </p>
                </div>
              </div>
            </div>

            {/* Payments & Pricing */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <span className="text-2xl">💳</span> Payments & Pricing
              </h2>
              <div className="space-y-3">
                <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                  <h3 className="font-semibold text-slate-900 mb-2">
                    What payment methods do you accept?
                  </h3>
                  <p className="text-sm text-slate-600">
                    We accept credit cards, debit cards, digital wallets, and
                    bank transfers.
                  </p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Is there a delivery fee?
                  </h3>
                  <p className="text-sm text-slate-600">
                    Delivery fees vary by location and order size. Free delivery
                    for orders over a certain amount.
                  </p>
                </div>
              </div>
            </div>

            {/* Orders & Delivery */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <span className="text-2xl">📦</span> Orders & Delivery
              </h2>
              <div className="space-y-3">
                <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                  <h3 className="font-semibold text-slate-900 mb-2">
                    How long does delivery take?
                  </h3>
                  <p className="text-sm text-slate-600">
                    Most orders are delivered within 2-4 hours. Times vary based
                    on your location and market availability.
                  </p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Can I modify my order?
                  </h3>
                  <p className="text-sm text-slate-600">
                    You can modify orders within 30 minutes of placement.
                    Contact support for changes after that.
                  </p>
                </div>
              </div>
            </div>

            {/* Refunds & Issues */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <span className="text-2xl">↩️</span> Refunds & Issues
              </h2>
              <div className="space-y-3">
                <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                  <h3 className="font-semibold text-slate-900 mb-2">
                    What's your refund policy?
                  </h3>
                  <p className="text-sm text-slate-600">
                    We offer full refunds for damaged or missing items. Report
                    issues within 24 hours of delivery.
                  </p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 hover:border-indigo-300 transition-all cursor-pointer">
                  <h3 className="font-semibold text-slate-900 mb-2">
                    How do I report a problem?
                  </h3>
                  <p className="text-sm text-slate-600">
                    Contact our support team via email, phone, or the help
                    section in your account.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Still need help?</h2>
            <p className="text-indigo-100 mb-6">
              Our support team is available 24/7 to assist you.
            </p>
            <button className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-slate-100 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
