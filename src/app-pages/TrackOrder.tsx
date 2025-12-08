export default function TrackOrder() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
              Track Your Order
            </h1>
            <p className="text-lg text-slate-600">
              Enter your order ID to track the status of your delivery in
              real-time.
            </p>
          </div>

          {/* Tracking Form */}
          <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-2xl p-8 shadow-md">
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="orderid"
                  className="block text-sm font-semibold text-slate-900 mb-2"
                >
                  Order ID
                </label>
                <input
                  type="text"
                  id="orderid"
                  placeholder="Enter your order ID (e.g., ORD-12345)"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-500 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
              >
                Track Order
              </button>
            </form>
          </div>

          {/* Tracking Information */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">📦</div>
              <h3 className="font-semibold text-slate-900">Order Placed</h3>
              <p className="text-sm text-slate-600 mt-1">Within 24 hours</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">🏪</div>
              <h3 className="font-semibold text-slate-900">In Transit</h3>
              <p className="text-sm text-slate-600 mt-1">Getting your items</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">🚚</div>
              <h3 className="font-semibold text-slate-900">Out for Delivery</h3>
              <p className="text-sm text-slate-600 mt-1">On the way</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">✓</div>
              <h3 className="font-semibold text-slate-900">Delivered</h3>
              <p className="text-sm text-slate-600 mt-1">Ready to enjoy</p>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <h3 className="font-semibold text-slate-900 mb-2">
                  How long does delivery take?
                </h3>
                <p className="text-slate-600">
                  Most deliveries are completed within 2-4 hours of order
                  placement. Express orders may arrive sooner.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <h3 className="font-semibold text-slate-900 mb-2">
                  Can I cancel my order?
                </h3>
                <p className="text-slate-600">
                  You can cancel your order within 30 minutes of placement.
                  After that, contact our support team.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
                <h3 className="font-semibold text-slate-900 mb-2">
                  What if my order is late?
                </h3>
                <p className="text-slate-600">
                  If your order is delayed, reach out to our support team. We
                  may offer compensation or a refund.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
