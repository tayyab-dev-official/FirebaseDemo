import { useOutletContext } from "react-router-dom";
import type { Product } from "../../ProductDetail";
import { Image, Upload, Plus } from "lucide-react";

export default function SellerProductPhotos() {
  const { product } = useOutletContext<{ product: Product }>();

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Product Photos</h2>

      {product.photos.imageUrl ? (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Current Photo
          </h3>
          <div className="relative group">
            <div className="bg-gray-100 rounded-lg overflow-hidden max-w-md">
              <img
                src={product.photos.imageUrl}
                alt={product.details.name}
                className="w-full h-64 object-cover group-hover:opacity-75 transition-opacity"
              />
            </div>
            <button className="absolute top-3 right-3 px-3 py-2 bg-red-500 text-white text-sm font-medium rounded hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100">
              Remove
            </button>
          </div>
          <p className="text-sm text-gray-600 mt-2">{product.details.name}</p>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-12 text-center border-2 border-dashed border-gray-300 mb-8">
          <Image className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-600 font-medium">
            No product image available
          </p>
        </div>
      )}

      {/* Upload Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-dashed border-blue-300 rounded-lg p-8 mb-8">
        <div className="text-center">
          <Upload className="mx-auto text-blue-600 mb-4" size={32} />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Upload New Photo
          </h3>
          <p className="text-gray-600 mb-6">
            Drag and drop your image here or click to browse
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2">
            <Plus size={20} />
            Choose Photo
          </button>
        </div>
      </div>

      {/* Photo Guidelines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h4 className="font-semibold text-gray-800 mb-2">✓ Best Practices</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Use high-quality images</li>
            <li>• Minimum size: 500x500px</li>
            <li>• Clear product visibility</li>
            <li>• Natural lighting preferred</li>
          </ul>
        </div>
        <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h4 className="font-semibold text-gray-800 mb-2">
            📁 Supported Formats
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• JPG/JPEG</li>
            <li>• PNG</li>
            <li>• WebP</li>
            <li>• Maximum 5MB per image</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
