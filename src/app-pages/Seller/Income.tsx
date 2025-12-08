import {
  DollarSign,
  TrendingUp,
  Calendar,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";

export default function Income() {
  // Sample income data
  const totalEarnings = 12450.5;
  const thisMonthEarnings = 3250.75;
  const pendingPayment = 1500.0;
  const completedOrders = 245;

  const incomeHistory = [
    {
      id: 1,
      date: "2024-01-20",
      orderId: "#ORD-12345",
      amount: 450.0,
      status: "Completed",
    },
    {
      id: 2,
      date: "2024-01-19",
      orderId: "#ORD-12344",
      amount: 325.5,
      status: "Completed",
    },
    {
      id: 3,
      date: "2024-01-18",
      orderId: "#ORD-12343",
      amount: 280.0,
      status: "Pending",
    },
    {
      id: 4,
      date: "2024-01-17",
      orderId: "#ORD-12342",
      amount: 500.0,
      status: "Completed",
    },
    {
      id: 5,
      date: "2024-01-16",
      orderId: "#ORD-12341",
      amount: 695.25,
      status: "Completed",
    },
  ];

  const paymentMethods = [
    {
      id: 1,
      name: "Bank Transfer",
      account: "****1234",
      isDefault: true,
    },
    {
      id: 2,
      name: "PayPal",
      account: "seller@example.com",
      isDefault: false,
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 md:mb-8 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Income Dashboard
            </h1>
            <p className="text-sm md:text-base text-gray-600 mt-1">
              Track your earnings and payouts
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
            <Download size={18} />
            Export Report
          </button>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Total Earnings Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Total Earnings
                </p>
                <h2 className="text-3xl font-bold text-blue-600 mt-2">
                  {totalEarnings}
                </h2>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <DollarSign className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          {/* This Month Card */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">This Month</p>
                <h2 className="text-3xl font-bold text-green-600 mt-2">
                  {thisMonthEarnings}
                </h2>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="text-green-600" size={24} />
              </div>
            </div>
            <p className="text-xs text-green-700 mt-3 flex items-center gap-1">
              <ArrowUpRight size={14} />
              12% increase from last month
            </p>
          </div>

          {/* Pending Payment Card */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-6 border border-orange-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Pending</p>
                <h2 className="text-3xl font-bold text-orange-600 mt-2">
                  {pendingPayment}
                </h2>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <Calendar className="text-orange-600" size={24} />
              </div>
            </div>
            <p className="text-xs text-orange-700 mt-3">
              To be paid in next payout cycle
            </p>
          </div>

          {/* Completed Orders Card */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Completed Orders
                </p>
                <h2 className="text-3xl font-bold text-purple-600 mt-2">
                  {completedOrders}
                </h2>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <ArrowDownLeft className="text-purple-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Income History */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Recent Transactions
              </h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </button>
            </div>

            <div className="space-y-3">
              {incomeHistory.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <DollarSign className="text-green-600" size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">
                          {transaction.orderId}
                        </p>
                        <p className="text-sm text-gray-500">
                          {transaction.date}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-gray-800">
                      +{transaction.amount}
                    </p>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        transaction.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods & Payout */}
          <div className="space-y-6">
            {/* Payment Methods */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Payment Methods
              </h2>
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800">
                          {method.name}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          {method.account}
                        </p>
                      </div>
                      {method.isDefault && (
                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded">
                          Default
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 px-4 py-2 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors">
                Add Payment Method
              </button>
            </div>

            {/* Payout Info */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Calendar size={18} />
                Next Payout
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Your next payout is scheduled for{" "}
                <strong>January 25, 2024</strong>
              </p>
              <button className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                Request Early Payout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
