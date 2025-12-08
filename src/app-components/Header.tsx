import Logo from "./Logo";
import Menu from "./Menu";
import useLocation from "../hooks/useLocation";

export default function Navbar() {
  const { location } = useLocation();
  const extractedLocation = location.split(',')[2]
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200/40 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-wrap items-center justify-between relative">
        <Logo />
        <Menu />
        <div className="flex items-center gap-6 mt-4">
          <div className="text-sm text-gray-600">
            📍 <span data-location>{extractedLocation}</span>
          </div>
        </div>
      </nav>
    </header>
  );
}
