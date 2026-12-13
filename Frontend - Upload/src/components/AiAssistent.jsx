
import React, { useState } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "./CartContext";

const occasions = [
  { name: "Birthday", emoji: "🎂", description: "Celebrate their special day" },
  { name: "Anniversary", emoji: "💖", description: "Mark your milestone together" },
  { name: "Valentines", emoji: "💝", description: "Show your love" },
  { name: "Housewarming", emoji: "🏠", description: "Welcome to new beginnings" },
  { name: "Any", label: "Any Occasion", emoji: "🎁", description: "Find a gift just because" },
];

const categories = [
  "Any", "Photo Gifts", "Jewelry", "Home Decor", "Self Care",
  "Art", "Accessories", "Food", "Stationery", "Toys", "Electronics",
];

export default function Quiz() {
  const { addToCart } = useCart();

  const [occasion, setOccasion] = useState("");
  const [recipient, setRecipient] = useState("friend");
  const [budget, setBudget] = useState(1000);
  const [category, setCategory] = useState("Any");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const findGifts = async () => {
    if (!occasion) {
      setError("Please select an occasion first.");
      return;
    }

    setLoading(true);
    setError("");
    setProducts([]);
    setSearched(true);

    try {
      const response = await fetch("http://localhost:5000/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budget: Number(budget),
          occasion,
          recipient,
          category,
        }),
      });

      if (!response.ok) {
        throw new Error(`Recommendation request failed (${response.status})`);
      }

      const data = await response.json();

      setProducts(Array.isArray(data) ? data : data.products ?? []);
    } catch (err) {
      console.error("Gift recommendation error:", err);
      setError(
        "Couldn't load recommendations. Check that the backend is running and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6efec] to-[#e7c5bb] py-12 px-4">
      {/* Heading */}
      <div className="text-center mb-10">
        <span className="bg-[#f3d6cf] text-sm px-4 py-1 rounded-full text-gray-700">
          AI Gift Finder
        </span>

        <h1 className="text-3xl font-semibold mt-4 text-gray-800">
          Find Your Perfect Gift
        </h1>

        <p className="text-gray-500 mt-2 text-sm">
          Tell us about the occasion and we'll find gifts from our catalogue.
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-center mb-6 text-gray-800">
          1. What's the occasion?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {occasions.map((item) => (
            <button
              type="button"
              key={item.name}
              onClick={() => {
                setOccasion(item.name);
                setError("");
              }}
              className={`text-left border rounded-xl p-4 transition hover:bg-[#FBEFEA] ${
                occasion === item.name
                  ? "border-[#e7a48b] bg-[#FBEFEA] ring-2 ring-[#f2b6a0]"
                  : "border-[#fee0e2] hover:border-gray-400"
              } ${item.name === "Any" ? "sm:col-span-2" : ""}`}
            >
              <span className="text-2xl">{item.emoji}</span>
              <h3 className="font-medium text-gray-800 mt-2">
                {item.label || item.name}
              </h3>
              <p className="text-sm text-gray-500">{item.description}</p>
            </button>
          ))}
        </div>

        {/* Recipient */}
        <div className="mt-8">
          <label htmlFor="recipient" className="block font-medium mb-2">
            2. Who are you buying for?
          </label>
          <select
            id="recipient"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full border rounded-xl p-3 bg-white"
          >
            <option value="friend">Friend</option>
            <option value="sister">Sister</option>
            <option value="brother">Brother</option>
            <option value="mother">Mother</option>
            <option value="father">Father</option>
            <option value="partner">Partner</option>
            <option value="child">Child</option>
            <option value="colleague">Colleague</option>
          </select>
        </div>

        {/* Category */}
        <div className="mt-6">
          <label htmlFor="category" className="block font-medium mb-2">
            3. Choose a category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-xl p-3 bg-white"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "Any" ? "Any Category" : item}
              </option>
            ))}
          </select>
        </div>

        {/* Budget */}
        <div className="mt-6">
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="budget" className="font-medium">
              4. What's your budget?
            </label>
            <span className="font-semibold text-gray-800">₹{budget}</span>
          </div>
          <input
            id="budget"
            type="range"
            min="100"
            max="5000"
            step="100"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-[#e7a48b]"
          />
          <div className="flex justify-between text-sm text-gray-500">
            <span>₹100</span>
            <span>₹5,000</span>
          </div>
        </div>

        <button
          type="button"
          onClick={findGifts}
          disabled={loading}
          className="w-full mt-8 bg-gray-900 text-white py-3 rounded-xl hover:bg-gray-700 disabled:opacity-60 transition"
        >
          {loading ? "Finding gifts..." : "Find My Gifts ✨"}
        </button>

        {error && (
          <p role="alert" className="text-red-600 text-sm mt-4 text-center">
            {error}
          </p>
        )}
      </div>

      {/* Recommendation results */}
      {searched && !loading && !error && (
        <section className="max-w-5xl mx-auto mt-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-5">
            Your Gift Recommendations
          </h2>

          {products.length === 0 ? (
            <p className="text-gray-600 bg-white rounded-xl p-6">
              No matching gifts found. Try a different occasion, category, or budget.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <article
                  key={product._id || product.id}
                  className="bg-white rounded-2xl p-4 shadow-sm"
                >
                  <img
                    src={product.image_url || product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-xl"
                    loading="lazy"
                  />

                  <p className="text-xs text-pink-600 mt-3">
                    {product.category}
                  </p>
                  <h3 className="font-semibold mt-1">{product.name}</h3>
                  <p className="font-semibold mt-2">₹{product.price}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {product.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="w-full mt-4 flex justify-center items-center gap-2 bg-[#f2b6a0] text-white py-2 rounded-xl hover:opacity-90"
                  >
                    <FiShoppingCart />
                    Add to Cart
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
