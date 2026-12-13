
import React, { useEffect, useState } from "react";
import { FiShoppingCart, FiStar } from "react-icons/fi";
import { RiHeartAddLine } from "react-icons/ri";
import {
  IoAddCircleOutline,
  IoRemoveCircleOutline,
} from "react-icons/io5";
import { useCart } from "./CartContext";

export default function Shop() {
  const [cat, setCat] = useState("All");
  const [occ, setOcc] = useState("All");
  const [price, setPrice] = useState(5000);

  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { items, totalPrice, cartCount, addToCart, removeFromCart } =
    useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5000/products");

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();

        const products = Array.isArray(data)
          ? data
          : Array.isArray(data.products)
            ? data.products
            : [];

        setProductsData(products);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Unable to load gifts. Please check that the backend is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filtered = productsData.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      (occ === "All" || p.occasion === occ) &&
      Number(p.price) <= Number(price)
  );

  return (
    <div className="bg-[#f6ebe6] min-h-screen px-10 py-10">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold text-gray-800">
          Discover Gifts
        </h1>

        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow">
          <div className="relative">
            <FiShoppingCart className="text-xl text-[#e7a48b]" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#e7a48b] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <p className="text-sm font-medium">₹{totalPrice}</p>
        </div>
      </div>

      <p className="text-gray-500 mb-6">
        {loading
          ? "Loading gifts..."
          : error
            ? error
            : `${filtered.length} gifts found`}
      </p>

      {/* FILTERS AND PRODUCTS */}
      <div className="flex gap-10">
        {/* FILTER SIDEBAR */}
        <div className="w-64 bg-white p-5 rounded-2xl shadow-sm h-fit sticky top-24">
          <h2 className="font-semibold mb-4">Filters</h2>

          {/* Category */}
          <div className="mb-6">
            <p className="text-sm font-medium mb-2">Category</p>

            {[
              "All",
              "Photo Gifts",
              "Jewelry",
              "Home Decor",
              "Self Care",
              "Art",
              "Accessories",
              "Food",
              "Stationery",
            ].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`block text-sm mb-2 px-3 py-1 rounded-full ${
                  cat === c
                    ? "bg-[#f2b6a0] text-white"
                    : "text-gray-600"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Occasion */}
          <div className="mb-6">
            <p className="text-sm font-medium mb-2">Occasion</p>

            {[
              "All",
              "Birthday",
              "Anniversary",
              "Valentines",
              "Housewarming",
              "Festival",
              "Any Occasion",
            ].map((o) => (
              <button
                key={o}
                onClick={() => setOcc(o)}
                className={`block text-sm mb-2 px-3 py-1 rounded-full ${
                  occ === o
                    ? "bg-[#f2b6a0] text-white"
                    : "text-gray-600"
                }`}
              >
                {o}
              </button>
            ))}
          </div>

          {/* Price */}
          <div>
            <p className="text-sm font-medium mb-2">Price Range</p>
            <input
              type="range"
              min="0"
              max="5000"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full"
            />
            <p className="text-sm mt-1">₹0 - ₹{price}</p>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="flex-1">
          {loading ? (
            <p className="text-center py-10">Loading products...</p>
          ) : error ? (
            <p className="text-center py-10 text-red-600">{error}</p>
          ) : filtered.length === 0 ? (
            <p className="text-center py-10 text-gray-600">
              No gifts match your filters.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {filtered.map((p) => {
                const productId = p.id ?? p._id;
                const qty = items[productId] || 0;

                return (
                  <div
                    key={productId}
                    className="bg-white rounded-2xl shadow-sm p-3 hover:shadow-md transition"
                  >
                    {/* IMAGE + RATING */}
                    <div className="relative">
                      <img
                        src={p.image_url || p.image}
                        alt={p.name}
                        className="h-52 w-full object-cover rounded-xl"
                        loading="lazy"
                      />

                      {p.rating != null && (
                        <div className="absolute top-2 right-2 bg-white px-2 py-1 text-xs rounded-full flex items-center gap-1 shadow">
                          <FiStar className="text-yellow-400" />
                          {p.rating}
                        </div>
                      )}
                    </div>

                    {/* CATEGORY */}
                    <span className="text-xs bg-pink-100 text-pink-600 px-2 py-1 rounded-full mt-2 inline-block">
                      {p.category}
                    </span>

                    {/* TITLE */}
                    <h3 className="font-medium mt-2 text-gray-800">
                      {p.name}
                    </h3>

                    {/* PRICE + CART */}
                    <div className="flex justify-between items-center mt-2">
                      <p className="font-semibold">₹{p.price}</p>

                      <div className="flex items-center gap-[10px]">
                        {qty === 0 ? (
                          <button
                            onClick={() => addToCart(p)}
                            className="bg-[#f2b6a0] p-2 rounded-full text-white"
                            aria-label={`Add ${p.name} to cart`}
                          >
                            <FiShoppingCart />
                          </button>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => removeFromCart(p)}
                              aria-label={`Remove one ${p.name}`}
                            >
                              <IoRemoveCircleOutline />
                            </button>

                            <span>{qty}</span>

                            <button
                              onClick={() => addToCart(p)}
                              aria-label={`Add one ${p.name}`}
                            >
                              <IoAddCircleOutline />
                            </button>
                          </div>
                        )}

                        <button
                          className="bg-[#f2b6a0] p-2 rounded-full text-white"
                          aria-label={`Add ${p.name} to wishlist`}
                          onClick={() =>
                            console.log("Wishlist feature not connected yet:", p.name)
                          }
                        >
                          <RiHeartAddLine />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
