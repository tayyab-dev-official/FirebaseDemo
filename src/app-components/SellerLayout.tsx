import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  Package,
  MessageSquare,
} from "lucide-react";

export default function SellerLayout() {
  const navItems = [
    { path: "/seller", label: "Dashboard", icon: LayoutDashboard },
    { path: "/seller/income", label: "Income", icon: TrendingUp },
    { path: "/seller/products", label: "Products", icon: Package },
    { path: "/seller/reviews", label: "Reviews", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-white shadow-md border-b-2 border-blue-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo/Title */}
            <div className="shrink-0">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Seller Hub
              </h1>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center gap-2 md:gap-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/seller"}
                    className={({
                      isActive,
                    }: {
                      isActive: boolean;
                    }): string => {
                      return isActive
                        ? "flex items-center gap-2 px-2 sm:px-3 md:px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg font-semibold transition-all duration-200 transform hover:shadow-xl text-sm md:text-base"
                        : "flex items-center gap-2 px-2 sm:px-3 md:px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-all duration-200 font-medium text-sm md:text-base";
                    }}
                  >
                    <Icon size={18} />
                    <span className="hidden sm:inline">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 md:py-8">
        <Outlet />
      </div>
    </div>
  );
}
