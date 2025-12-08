import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="relative z-10 mt-32">
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-400/10 to-transparent"></div>
        <div className="relative px-6 sm:px-8 lg:px-12 py-16 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to shop local?
          </h2>
          <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of customers supporting their neighborhood businesses
            while enjoying fresh products at fair prices.
          </p>
          <Link
            to="/browse"
            className="inline-block px-8 py-3 bg-white hover:bg-slate-50 text-indigo-600 font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Get Started Today
          </Link>
        </div>
      </div>
    </section>
  );
}
