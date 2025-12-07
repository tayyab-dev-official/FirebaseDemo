import { useState } from "react";
import { seedProducts } from "../backend/seedFirestore";

export default function SeedButton() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSeed = async () => {
    setLoading(true);
    setMessage("");
    try {
      const count = await seedProducts();
      setMessage(`✅ Successfully seeded ${count} products to Firestore!`);
      setIsSuccess(true);
    } catch (error) {
      setMessage(`❌ Error seeding data: ${error}`);
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={handleSeed}
        disabled={loading}
        className={`px-4 py-2 rounded-lg font-semibold text-white transition-all ${
          loading
            ? "bg-slate-400 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-indigo-700 active:scale-95"
        }`}
      >
        {loading ? "Seeding..." : "Seed Data"}
      </button>
      {message && (
        <div
          className={`mt-3 p-3 rounded-lg text-sm ${
            isSuccess
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}
