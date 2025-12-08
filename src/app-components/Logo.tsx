import { Link } from "react-router-dom";
import logo from "../assets/revealian/logo-without-company-name-and-tagline.png";

export default function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-1.5 sm:gap-2 md:gap-3 group hover:opacity-90 transition-all duration-300 flex-shrink-0"
    >
      <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300 flex-shrink-0">
        <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
          <img
            src={logo}
            alt="Revealian logo"
            className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 object-cover"
          />
        </div>
      </div>
      <div className="flex flex-col gap-0 sm:gap-0.5">
        <div className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-gray-900 leading-tight tracking-tight">
          REVEALIAN
        </div>
        <div className="text-[10px] sm:text-xs md:text-xs text-gray-600 group-hover:text-indigo-600 transition-colors duration-300 leading-tight font-medium">
          Delivery Folks Service
        </div>
        <div className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 group-hover:text-indigo-600 transition-colors duration-300 leading-tight max-w-xs sm:max-w-sm">
          You pick the product — we handle the delivery
        </div>
      </div>
    </Link>
  );
}
