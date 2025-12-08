import { NavLink, Outlet, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSingleProduct } from "../../backend/database";
import type { Product } from "../ProductDetail";
import { AlertCircle, Package } from "lucide-react";

export default function SellerProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        if (id) {
          const data = await getSingleProduct(id);
          setProduct(data);
        }
      } catch (err) {
        setError("Failed to load product");
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center gap-4 max-w-md">
          <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
          <div>
            <h3 className="font-semibold text-red-800">Error</h3>
            <p className="text-red-700 text-sm">
              {error || "Product not found"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { path: "", label: "Details", icon: "📋" },
    { path: "pricing", label: "Pricing", icon: "💰" },
    { path: "photos", label: "Photos", icon: "📸" },
    { path: "reviews", label: "Reviews", icon: "⭐" },
  ];

  return (
    <div className="p-4 md:p-8 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
      {/* Product Header */}
      <div className="bg-white rounded-lg shadow-md p-4 md:p-8 mb-6 md:mb-8">
        <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
          {/* Product Image */}
          <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
            {product.photos?.imageUrl ? (
              <img
                src={product.photos.imageUrl}
                alt={product.details.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <Package className="text-gray-400" size={32} />
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <h1 className="text-xl md:text-3xl font-bold text-gray-800 mb-2">
              {product.details.name}
            </h1>
            <p className="text-gray-600 text-lg mb-4">
              {product.details.description}
            </p>

            {/* Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <div>
                <p className="text-xs md:text-sm text-gray-500">Category</p>
                <p className="font-semibold text-sm md:text-base text-gray-800">
                  {product.details.category}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Sub Category</p>
                <p className="font-semibold text-gray-800">
                  {product.details.subCategory}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Price</p>
                <p className="font-semibold text-green-600 text-xl">
                  {product.pricing.price}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Unit</p>
                <p className="font-semibold text-gray-800">
                  {product.pricing.unit}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
              Edit
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors">
              More
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <nav className="flex flex-wrap border-b border-gray-200">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={`/seller/products/${id}${item.path ? "/" + item.path : ""}`}
              end={item.path === ""}
              className={({ isActive }: { isActive: boolean }): string => `
                flex items-center gap-2 px-6 py-4 font-medium border-b-2 transition-all duration-200
                ${
                  isActive
                    ? "border-blue-600 text-blue-600 bg-blue-50"
                    : "border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50"
                }
              `}
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <Outlet context={{ product }} />
      </div>
    </div>
  );
}
