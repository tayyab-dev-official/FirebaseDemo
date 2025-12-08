import { ShoppingBag, TrendingUp, Star, Users } from "lucide-react";

export default function SellerDashboard() {
  const stats = [
    {
      title: "Total Products",
      value: "12",
      icon: ShoppingBag,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Sales",
      value: 2450,
      icon: TrendingUp,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Average Rating",
      value: "4.8/5",
      icon: Star,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Active Customers",
      value: "34",
      icon: Users,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
      {/* Header */}
      <div className="mb-8 md:mb-12">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">
          Seller Dashboard
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Welcome back! Here's an overview of your business performance.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-600 font-medium text-sm">
                  {stat.title}
                </h3>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="md:col-span-2 lg:col-span-2 bg-white rounded-lg shadow-md p-4 md:p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    Order #{1000 + item} completed
                  </p>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                  Completed
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Links</h2>
          <div className="space-y-3">
            <a
              href="/seller/products"
              className="block p-3 bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium rounded-lg transition-colors"
            >
              View Products
            </a>
            <a
              href="/seller/income"
              className="block p-3 bg-green-50 hover:bg-green-100 text-green-700 font-medium rounded-lg transition-colors"
            >
              View Income
            </a>
            <a
              href="/seller/reviews"
              className="block p-3 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 font-medium rounded-lg transition-colors"
            >
              View Reviews
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
