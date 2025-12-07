import { NavLink, useLocation } from "react-router-dom";
import { FaBars, FaXmark } from "react-icons/fa6";
import { useState, useEffect } from "react";

interface MenuLink {
  path: string;
  label: string;
}

const PUBLIC_LINKS: MenuLink[] = [
//   { path: "/", label: "Home" },
  { path: "/market", label: "Market" },
  { path: "/about", label: "About" },
];

const ADMIN_LINKS: MenuLink[] = [
  { path: "/admin", label: "Dashboard" },
  { path: "/admin/users", label: "Users" },
  { path: "/admin/settings", label: "Settings" },
];

const SELLER_LINKS: MenuLink[] = [
  { path: "/seller", label: "Seller" },
  { path: "/market", label: "Market" },
  { path: "/about", label: "About" },
];

const DELIVERY_LINKS: MenuLink[] = [
  { path: "/delivery", label: "Dashboard" },
  { path: "/delivery/orders", label: "Orders" },
  { path: "/delivery/history", label: "History" },
];

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const activeMenuStyle = "font-bold text-orange-800 underline decoration-4"

  const getMenuLinks = (): MenuLink[] => {
    const pathname = location.pathname;

    if (pathname.startsWith("/admin")) {
      return ADMIN_LINKS;
    } else if (pathname.startsWith("/seller")) {
      return SELLER_LINKS;
    } else if (pathname.startsWith("/delivery")) {
      return DELIVERY_LINKS;
    } else {
      return PUBLIC_LINKS;
    }
  };

  const menuLinks = getMenuLinks();

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      setIsOpen(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  return (
    <div className="flex items-center relative">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-all duration-300 hover:scale-110"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <FaXmark className="w-6 h-6" />
        ) : (
          <FaBars className="w-6 h-6" />
        )}
      </button>

      {/* Desktop Navigation Links */}
      <div className="hidden lg:flex gap-8">
        {menuLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }: { isActive: boolean }): string =>
              `text-gray-600 hover:text-indigo-600 font-medium text-sm transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-linear-to-r after:from-indigo-500 after:to-purple-600 after:transition-all after:duration-300 hover:after:w-full ${
                isActive ? activeMenuStyle : ""
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="fixed top-[73px] left-0 right-0 lg:hidden border-t border-gray-200/40 bg-white shadow-lg z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-2">
            {menuLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }: { isActive: boolean }): string =>
                  `block px-4 py-2.5 rounded-lg text-gray-600 hover:text-indigo-600 hover:bg-linear-to-r hover:from-indigo-50 hover:to-purple-50 font-medium text-sm transition-all duration-300 ${
                    isActive ? activeMenuStyle : ""
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
