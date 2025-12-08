import { useOutletContext } from "react-router-dom";
import type { Product } from "../../ProductDetail";
import { Star, MessageCircle, ThumbsUp, MessageSquare } from "lucide-react";

export default function SellerProductReviews() {
  const { product } = useOutletContext<{ product: Product }>();

  // Sample reviews data
  const reviews = [
    {
      id: 1,
      rating: 5,
      reviewer: "John Doe",
      date: "2024-01-15",
      comment: "Excellent quality! Highly recommend this product.",
      helpful: 12,
    },
    {
      id: 2,
      rating: 4,
      reviewer: "Jane Smith",
      date: "2024-01-10",
      comment: "Good product, fast shipping. Minor packaging issue.",
      helpful: 8,
    },
    {
      id: 3,
      rating: 5,
      reviewer: "Mike Johnson",
      date: "2024-01-05",
      comment: "Perfect! Exactly what I was looking for.",
      helpful: 15,
    },
  ];

  const avgRating: number =
    reviews.length > 0
      ? parseFloat(
          (
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          ).toFixed(1)
        )
      : 0;

  const ratingStats = {
    5: reviews.filter((r) => r.rating === 5).length,
    4: reviews.filter((r) => r.rating === 4).length,
    3: reviews.filter((r) => r.rating === 3).length,
    2: reviews.filter((r) => r.rating === 2).length,
    1: reviews.filter((r) => r.rating === 1).length,
  };

  const RatingBar = ({ stars, count }: { stars: number; count: number }) => (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-gray-700 w-12">{stars}★</span>
      <div className="flex-1 bg-gray-200 rounded-full h-2">
        <div
          className="bg-yellow-400 h-2 rounded-full transition-all"
          style={{
            width: `${count > 0 ? (count / reviews.length) * 100 : 0}%`,
          }}
        />
      </div>
      <span className="text-sm text-gray-600 w-8">{count}</span>
    </div>
  );

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Customer Reviews for {product.details.name}
      </h2>

      {/* Rating Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Average Rating Card */}
        <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg p-6 border border-yellow-200">
          <div className="text-center">
            <div className="text-5xl font-bold text-yellow-600 mb-2">
              {avgRating}
            </div>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={`${
                    i < Math.round(avgRating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600">
              Based on {reviews.length} reviews
            </p>
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="md:col-span-2 bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-4">
            Rating Distribution
          </h3>
          <div className="space-y-3">
            <RatingBar stars={5} count={ratingStats[5]} />
            <RatingBar stars={4} count={ratingStats[4]} />
            <RatingBar stars={3} count={ratingStats[3]} />
            <RatingBar stars={2} count={ratingStats[2]} />
            <RatingBar stars={1} count={ratingStats[1]} />
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <h3 className="text-xl font-bold text-gray-800 mb-4">All Reviews</h3>
      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-gray-800">
                    {review.reviewer}
                  </h4>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${
                          i < review.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium">
                {review.rating}★
              </span>
            </div>

            <p className="text-gray-700 mb-4">{review.comment}</p>

            <div className="flex gap-4 text-sm text-gray-600">
              <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                <ThumbsUp size={16} />
                Helpful ({review.helpful})
              </button>
              <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                <MessageCircle size={16} />
                Reply
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Seller Response Section */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
        <div className="flex gap-3 mb-4">
          <MessageSquare className="text-blue-600 flex-shrink-0" size={24} />
          <div>
            <h3 className="font-semibold text-gray-800">Seller Responses</h3>
            <p className="text-sm text-gray-600">
              Respond to customer reviews to build trust
            </p>
          </div>
        </div>
        <p className="text-sm text-gray-700 mb-4">
          You haven't responded to any reviews yet. Engage with your customers
          to improve satisfaction ratings.
        </p>
        <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          View Review Notifications
        </button>
      </div>
    </div>
  );
}
