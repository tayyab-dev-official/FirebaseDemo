import { Link } from "react-router-dom";
import heroImage from "../assets/FruitsShop.jpg";

export default function Hero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-20">
      {/* Mobile: Hero Image (shown first on mobile, reordered on desktop) */}
      <div className="relative order-first lg:order-last">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={heroImage}
            alt="Fresh local market products"
            className="w-full h-48 sm:h-64 lg:h-96 object-cover"
          />
          {/* Overlay gradient for better text readability if needed */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
        {/* Decorative element */}
        <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-indigo-200/30 rounded-full blur-2xl"></div>
      </div>

      {/* Left: Text Content */}
      <div className="space-y-8 max-w-3xl order-last lg:order-first">
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-tight">
            <span className="text-slate-900">Your neighborhood market,</span>
            <span className="block bg-gradient-to-r from-indigo-600 to-indigo-700 bg-clip-text text-transparent">
              delivered to your door
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Fresh products from trusted local shops without middlemen or
            markups.
          </p>
        </div>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
          Revealian connects you directly with neighborhood markets. Choose what
          you need, and our delivery team will pick it up fresh and bring it to
          your doorstep within hours. Support local, get quality, pay fair
          prices.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-8">
          <Link
            to="/browse"
            className="px-7 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 text-center"
          >
            Get Started
          </Link>
          <Link
            to="/about"
            className="px-7 py-3 border-2 border-indigo-200 hover:border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold rounded-lg transition-all duration-200 text-center"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}
