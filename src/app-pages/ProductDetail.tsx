import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSingleProduct } from "../backend/database";

export type Product = {
  id: string;
  details: {
    name: string;
    category: string;
    subCategory: string;
    description: string;
    sellerId: string;
  };
  pricing: {
    unit: string;
    price: number;
  };
  photos: {
    imageUrl: string;
  };
};

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log("ProductDetail params:", { id });
    const fetchProduct = async () => {
      try {
        setLoading(true);
        if (id) {
          console.log("Fetching product with id:", id);
          const data = await getSingleProduct(id);
          console.log("Fetched product data:", data);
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
      <div className="min-h-screen bg-linear-to-b from-slate-50 to-indigo-50/50 relative overflow-hidden">
        {/* Subtle background accent */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 left-10 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Loading...</h1>
          <p className="text-lg text-slate-600">Fetching product details</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-linear-to-b from-slate-50 to-indigo-50/50 relative overflow-hidden">
        {/* Subtle background accent */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 left-10 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {error || "Product Not Found"}
          </h1>
          <p className="text-lg text-slate-600 mb-8">
            The product you're looking for doesn't exist.
          </p>
          <Link
            to="/browse"
            className="inline-block px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-200"
          >
            Back to Browse
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-indigo-50/50 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 left-10 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32">
        {/* Back button */}
        <Link
          to="/market"
          className="mb-8 flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold transition-colors"
        >
          <span>←</span> Back to all {product.details.category}
        </Link>

        {/* Product detail section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="flex items-center justify-center">
            <div className="w-full h-96 bg-white rounded-2xl shadow-lg overflow-hidden flex items-center justify-center">
              <img
                src={product.photos.imageUrl}
                alt={product.details.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col justify-center">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
                {product.details.category}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              {product.details.name}
            </h1>

            <p className="text-lg text-slate-600 mb-8">
              {product.details.description}
            </p>

            {/* Details */}
            <div className="grid grid-cols-2 gap-6 mb-8 p-6 bg-white rounded-xl shadow-md">
              <div>
                <p className="text-sm text-slate-500 font-semibold mb-1">
                  Unit
                </p>
                <p className="text-lg text-slate-900 font-semibold">
                  {product.pricing.unit}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500 font-semibold mb-1">
                  Category
                </p>
                <p className="text-lg text-slate-900 font-semibold">
                  {product.details.subCategory}
                </p>
              </div>
            </div>

            {/* Price and CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
              <div>
                <p className="text-sm text-slate-500 mb-2">Price</p>
                <p className="text-5xl font-bold text-indigo-600">
                  {product.pricing.price}
                </p>
              </div>
              <button className="flex-1 sm:flex-none px-12 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:-translate-y-0.5">
                Add to Cart
              </button>
            </div>

            {/* Additional info */}
            <div className="p-6 bg-indigo-50 rounded-xl border border-indigo-100">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Why Choose This?
              </h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 font-bold mt-1">✓</span>
                  <span>Sourced from local markets ensuring freshness</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 font-bold mt-1">✓</span>
                  <span>Fair prices that support local farmers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 font-bold mt-1">✓</span>
                  <span>Fast delivery within 2 hours</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-indigo-600 font-bold mt-1">✓</span>
                  <span>Quality guaranteed or money back</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
