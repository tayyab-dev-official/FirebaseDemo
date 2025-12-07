import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllProducts } from "../../backend/database";
import type { Product } from "../ProductDetail";
import { ShoppingBag, AlertCircle } from "lucide-react";

export default function SellerProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSellerProducts = async () => {
      try {
        setLoading(true);
        const sellerProducts = await getAllProducts("seller_fruits_001");
        setProducts(sellerProducts);
      } catch (err) {
        console.error("Error fetching seller products:", err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchSellerProducts();
  }, []);

  if (loading) {
    return (
      <div className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center gap-4">
          <AlertCircle className="text-red-600" size={24} />
          <div>
            <h3 className="font-semibold text-red-800">
              Error loading products
            </h3>
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <ShoppingBag className="text-blue-600" size={32} />
              <h1 className="text-3xl font-bold text-gray-800">My Products</h1>
            </div>
            <p className="text-gray-600">
              Manage and monitor your product listings
            </p>
          </div>
          <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Add Product
          </button>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <ShoppingBag size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 text-lg">No products found</p>
          <p className="text-gray-500 text-sm mt-1">
            Start by adding your first product
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/seller/products/${product.id}`}
              className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:translate-y-[-4px]"
            >
              {/* Product Image */}
              <div className="h-40 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center group-hover:from-blue-100 group-hover:to-blue-200 transition-all overflow-hidden">
                {product.photos?.imageUrl ? (
                  <img
                    src={product.photos.imageUrl}
                    alt={product.details.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <ShoppingBag
                    className="text-gray-400 group-hover:text-blue-400"
                    size={40}
                  />
                )}
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {product.details.name}
                </h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.details.description}
                </p>

                {/* Category & Price */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium px-2 py-1 bg-blue-50 text-blue-700 rounded">
                    {product.details.category}
                  </span>
                  <span className="text-xs text-gray-500">
                    {product.pricing.unit}
                  </span>
                </div>

                {/* Price */}
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-2xl font-bold text-green-600">
                    {product.pricing.price}
                  </p>
                </div>

                {/* Action */}
                <button className="mt-4 w-full py-2 bg-blue-50 text-blue-600 font-medium rounded-lg hover:bg-blue-100 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  View Details
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
