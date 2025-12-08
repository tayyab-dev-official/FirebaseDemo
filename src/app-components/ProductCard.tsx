import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  price: number;
  market: string;
  description: string;
  unit: string;
}

export default function ProductCard({
  id,
  image,
  name,
  price,
  market,
  description,
  unit,
}: ProductCardProps) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Cart functionality will be added here
  };

  return (
    <Link
      to={`/market/${id}`}
      className="block"
      aria-label={`View details for ${name}, priced at ${price} per ${unit}`}
    >
      <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
        <div className="relative h-48 bg-linear-to-br from-slate-200 to-slate-300 flex items-center justify-center overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={`${name} - Fresh produce from local market`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-4xl">📦</div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-base font-semibold text-slate-900 mb-1">
            {name}
          </h3>
          <p className="text-sm text-slate-500 mb-1">{market}</p>
          {unit && <p className="text-xs text-slate-400 mb-3">{unit}</p>}
          {description && (
            <p className="text-xs text-slate-600 mb-3 line-clamp-2">
              {description}
            </p>
          )}
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-indigo-600">{price}</span>
            <button
              onClick={handleAddToCart}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
