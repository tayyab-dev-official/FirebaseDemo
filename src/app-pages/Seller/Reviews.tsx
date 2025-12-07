import {
  Star,
  MessageCircle,
  ThumbsUp,
  Filter,
  MessageSquare,
  Zap,
} from "lucide-react";

export default function Reviews() {
  // Seller reviews data
  const sellerRating: number = 4.7;
  const totalReviews: number = 186;
  const responseRate: number = 98;

  const reviews = [
    {
      id: 1,
      rating: 5,
      reviewer: "Alice Johnson",
      product: "Organic Apple Bundle",
      date: "2024-01-18",
      comment:
        "Excellent quality fruits! Very fresh and delivered quickly. Great seller!",
      verified: true,
      helpful: 24,
    },
    {
      id: 2,
      rating: 5,
      reviewer: "Bob Williams",
      product: "Fresh Banana",
      date: "2024-01-17",
      comment: "Perfect condition, exactly as described. Highly recommend!",
      verified: true,
      helpful: 18,
    },
    {
      id: 3,
      rating: 4,
      reviewer: "Carol White",
      product: "Mixed Berries",
      date: "2024-01-16",
      comment:
        "Good quality overall. One small issue with packaging but seller responded quickly.",
      verified: true,
      helpful: 12,
    },
    {
      id: 4,
      rating: 5,
      reviewer: "David Brown",
      product: "Citrus Selection",
      date: "2024-01-15",
      comment: "Best fruits I've bought online. Will definitely order again!",
      verified: true,
      helpful: 31,
    },
    {
      id: 5,
      rating: 4,
      reviewer: "Emma Davis",
      product: "Fresh Mango",
      date: "2024-01-14",
      comment: "Good fruits, delivery was a bit slower than expected.",
      verified: false,
      helpful: 9,
    },
  ];

  const ratingDistribution = [
    { stars: 5, count: 156, percentage: 84 },
    { stars: 4, count: 22, percentage: 12 },
    { stars: 3, count: 5, percentage: 2 },
    { stars: 2, count: 2, percentage: 1 },
    { stars: 1, count: 1, percentage: 1 },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Seller Reviews</h1>
          <p className="text-gray-600 mt-1">
            Customer feedback and rating overview
          </p>
        </div>

        {/* Rating Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Overall Rating */}
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg p-6 border border-yellow-200 hover:shadow-lg transition-shadow">
            <div className="text-center">
              <div className="text-5xl font-bold text-yellow-600 mb-2">
                {sellerRating}
              </div>
              <div className="flex justify-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={`${
                      i < Math.floor(sellerRating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600">
                Based on {totalReviews} reviews
              </p>
            </div>
          </div>

          {/* Response Rate */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Response Rate
                </p>
                <h2 className="text-4xl font-bold text-green-600 mt-2">
                  {responseRate}%
                </h2>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <Zap className="text-green-600" size={24} />
              </div>
            </div>
            <p className="text-xs text-green-700">
              You respond to {responseRate}% of reviews
            </p>
          </div>

          {/* Review Summary */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  Total Reviews
                </p>
                <h2 className="text-4xl font-bold text-blue-600 mt-2">
                  {totalReviews}
                </h2>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <MessageSquare className="text-blue-600" size={24} />
              </div>
            </div>
            <p className="text-xs text-blue-700">All time reviews count</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Reviews List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                Recent Reviews
              </h2>
              <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                <Filter size={16} />
                Filter
              </button>
            </div>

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
                        {review.verified && (
                          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded">
                            ✓ Verified
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        {review.product} • {review.date}
                      </p>
                    </div>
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

                  <p className="text-gray-700 mb-4">{review.comment}</p>

                  <div className="flex gap-4 text-sm text-gray-600 pb-4 border-b border-gray-200">
                    <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                      <ThumbsUp size={16} />
                      Helpful ({review.helpful})
                    </button>
                    <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                      <MessageCircle size={16} />
                      Reply
                    </button>
                  </div>

                  <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
                    <p className="text-xs text-blue-700 font-medium mb-2">
                      Your Response
                    </p>
                    <p className="text-sm text-gray-700">
                      Thank you for your kind words! We appreciate your business
                      and hope to serve you again soon.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Rating Distribution
              </h2>
              <div className="space-y-4">
                {ratingDistribution.map((item) => (
                  <div key={item.stars} className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-700 w-8">
                      {item.stars}★
                    </span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full transition-all"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Zap size={18} className="text-blue-600" />
                Improve Your Rating
              </h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>✓ Respond to all reviews promptly</li>
                <li>✓ Address customer concerns</li>
                <li>✓ Maintain consistent quality</li>
                <li>✓ Ship items carefully</li>
                <li>✓ Provide excellent service</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
