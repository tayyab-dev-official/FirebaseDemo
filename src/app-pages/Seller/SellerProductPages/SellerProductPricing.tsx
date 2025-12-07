import { useOutletContext } from "react-router-dom";
import type { Product } from "../../ProductDetail";
import { DollarSign, Package, TrendingUp } from "lucide-react";

export default function SellerProductPricing() {
  const { product } = useOutletContext<{ product: Product }>();

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Pricing Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Price */}
        <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 border border-green-300 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <DollarSign className="text-green-600" size={24} />
            <label className="text-sm font-semibold text-gray-700">Price</label>
          </div>
          <p className="text-4xl font-bold text-green-600 ml-9">
            {product.pricing.price}
          </p>
          <p className="text-sm text-gray-600 ml-9 mt-1">Per unit</p>
        </div>

        {/* Unit */}
        <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-300 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <Package className="text-blue-600" size={24} />
            <label className="text-sm font-semibold text-gray-700">Unit</label>
          </div>
          <p className="text-4xl font-bold text-blue-600 ml-9">
            {product.pricing.unit}
          </p>
          <p className="text-sm text-gray-600 ml-9 mt-1">Measurement unit</p>
        </div>
      </div>

      {/* Pricing Info Card */}
      <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg">
        <div className="flex items-start gap-4">
          <TrendingUp
            className="text-purple-600 flex-shrink-0 mt-1"
            size={20}
          />
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">
              Price Management
            </h3>
            <p className="text-gray-700 mb-4">
              Manage and update your product pricing. You can adjust prices
              based on market demand and inventory levels.
            </p>
            <button className="px-4 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors">
              Update Price
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Strategy Tips */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
          <p className="font-semibold text-gray-800 mb-2">💡 Tip 1</p>
          <p className="text-sm text-gray-600">
            Review competitor pricing regularly
          </p>
        </div>
        <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
          <p className="font-semibold text-gray-800 mb-2">💡 Tip 2</p>
          <p className="text-sm text-gray-600">
            Consider seasonal price adjustments
          </p>
        </div>
        <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
          <p className="font-semibold text-gray-800 mb-2">💡 Tip 3</p>
          <p className="text-sm text-gray-600">
            Offer volume discounts for bulk orders
          </p>
        </div>
      </div>
    </div>
  );
}
