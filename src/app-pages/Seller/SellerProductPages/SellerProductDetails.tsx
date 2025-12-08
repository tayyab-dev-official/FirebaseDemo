import { useOutletContext } from "react-router-dom";
import type { Product } from "../../ProductDetail";
import { Package, Tag, FileText, User } from "lucide-react";

export default function SellerProductDetails() {
  const { product } = useOutletContext<{ product: Product }>();

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Product Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Product Name */}
        <div className="p-5 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <Package className="text-blue-600" size={20} />
            <label className="text-sm font-semibold text-gray-600">
              Product Name
            </label>
          </div>
          <p className="text-lg font-semibold text-gray-800 ml-8">
            {product.details.name}
          </p>
        </div>

        {/* Category */}
        <div className="p-5 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <Tag className="text-green-600" size={20} />
            <label className="text-sm font-semibold text-gray-600">
              Category
            </label>
          </div>
          <p className="text-lg font-semibold text-gray-800 ml-8">
            {product.details.category}
          </p>
        </div>

        {/* Sub Category */}
        <div className="p-5 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <Tag className="text-purple-600" size={20} />
            <label className="text-sm font-semibold text-gray-600">
              Sub Category
            </label>
          </div>
          <p className="text-lg font-semibold text-gray-800 ml-8">
            {product.details.subCategory}
          </p>
        </div>

        {/* Seller ID */}
        <div className="p-5 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <User className="text-orange-600" size={20} />
            <label className="text-sm font-semibold text-gray-600">
              Seller ID
            </label>
          </div>
          <p className="text-lg font-semibold text-gray-800 ml-8">
            {product.details.sellerId}
          </p>
        </div>

        {/* Description */}
        <div className="md:col-span-2 p-5 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="text-indigo-600" size={20} />
            <label className="text-sm font-semibold text-gray-600">
              Description
            </label>
          </div>
          <p className="text-gray-800 leading-relaxed ml-8">
            {product.details.description}
          </p>
        </div>
      </div>

      {/* Edit Button */}
      <div className="mt-8">
        <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Edit Details
        </button>
      </div>
    </div>
  );
}
