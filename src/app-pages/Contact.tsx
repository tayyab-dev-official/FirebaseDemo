export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50/50 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 left-10 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-slate-600">
            We'd love to hear from you. Send us a message and we'll respond as
            soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-8">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-600 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-600 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="How can we help?"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-600 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Your message..."
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-600 transition-colors resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                📧 Email
              </h3>
              <p className="text-slate-600">support@revealian.com</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                📱 Phone
              </h3>
              <p className="text-slate-600">+1 (555) 123-4567</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                🕐 Hours
              </h3>
              <p className="text-slate-600">Monday - Friday: 8am - 6pm</p>
              <p className="text-slate-600">Saturday - Sunday: 9am - 5pm</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm border border-indigo-100/50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                📍 Location
              </h3>
              <p className="text-slate-600">
                123 Main Street, Your City, ST 12345
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
