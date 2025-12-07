export default function Features() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
      <div className="p-6 rounded-xl bg-white/60 backdrop-blur-sm border border-indigo-100/50 hover:border-indigo-300 shadow-sm hover:shadow-md transition-all duration-200">
        <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-xl mb-4">
          🚚
        </div>
        <h3 className="text-base font-semibold text-slate-900 mb-2">
          Fast Delivery
        </h3>
        <p className="text-sm text-slate-600">
          Products delivered within hours, not days
        </p>
      </div>
      <div className="p-6 rounded-xl bg-white/60 backdrop-blur-sm border border-indigo-100/50 hover:border-indigo-300 shadow-sm hover:shadow-md transition-all duration-200">
        <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-xl mb-4">
          🏪
        </div>
        <h3 className="text-base font-semibold text-slate-900 mb-2">
          Local Markets
        </h3>
        <p className="text-sm text-slate-600">
          Direct connection with neighborhood shops
        </p>
      </div>
      <div className="p-6 rounded-xl bg-white/60 backdrop-blur-sm border border-indigo-100/50 hover:border-indigo-300 shadow-sm hover:shadow-md transition-all duration-200">
        <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-xl mb-4">
          💳
        </div>
        <h3 className="text-base font-semibold text-slate-900 mb-2">
          Fair Pricing
        </h3>
        <p className="text-sm text-slate-600">No markups, no middlemen fees</p>
      </div>
    </div>
  );
}
