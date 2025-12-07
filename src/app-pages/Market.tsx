import { useEffect, useState, useMemo, lazy, Suspense } from "react";
import { type Product } from "./ProductDetail";
import { getAllProducts } from "../backend/database";
import { LoadingFallback } from "../components/LoadingFallback";

const ProductCard = lazy(() => import("../app-components/ProductCard"));

export default function Market() {
  const [fruits, setFruits] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFruits = async () => {
      try {
        setLoading(true);
        const fetchedFruits = await getAllProducts();
        setFruits(fetchedFruits);
      } catch (err) {
        setError("Failed to load products");
        console.error("Error fetching fruits:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFruits();
  }, []);

  // Memoize the mapped products to prevent unnecessary recalculations
  const products = useMemo(() => {
    return fruits.map((product) => ({
      id: product.id,
      name: product.details.name,
      price: product.pricing.price,
      market: product.details.category,
      image: product.photos.imageUrl,
      description: product.details.description,
      unit: product.pricing.unit,
    }));
  }, [fruits]);

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-indigo-50/50 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 left-10 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Browse Products
          </h1>
          <p className="text-lg text-slate-600">
            Fresh products from trusted local markets
          </p>
        </div>

        {loading && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600">Loading products...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-lg text-red-600">{error}</p>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600">No products available</p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <Suspense fallback={<LoadingFallback />}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </Suspense>
        )}
      </div>
    </div>
  );
}
