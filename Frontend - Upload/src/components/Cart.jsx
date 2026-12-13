import React from "react";
import { useCart } from "./CartContext";
import { IoAddCircleOutline, IoRemoveCircleOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { productsData } from "../data/products"; // ✅ FIXED PATH

export default function Cart() {
  const { items, addToCart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const cartProducts = productsData.filter((p) => items[p.id]);

  const totalPrice = cartProducts.reduce(
    (total, p) => total + p.price * items[p.id],
    0
  );

  if (cartProducts.length === 0) {
    return (
      <div className="min-h-screen bg-[#f6ebe6] flex items-center justify-center">
        <p className="text-gray-500 text-lg">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="bg-[#f6ebe6] min-h-screen px-10 py-10">
      <h1 className="text-3xl font-semibold mb-8">My Cart</h1>

      <div className="flex gap-10">

        {/* LEFT - PRODUCTS */}
        <div className="flex-1 space-y-6">

          {cartProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white p-5 rounded-xl shadow-sm flex gap-5 items-center"
            >
              {/* IMAGE */}
              <img
                src={p.image}
                alt={p.name}
                className="w-24 h-24 object-cover rounded-lg"
              />

              {/* INFO */}
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{p.name}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  ₹{p.price} each
                </p>

                {/* QTY */}
                <div className="flex items-center gap-3 mt-3">
                  <button onClick={() => removeFromCart(p)}>
                    <IoRemoveCircleOutline className="text-xl text-[#e7a48b]" />
                  </button>

                  <span className="font-medium">{items[p.id]}</span>

                  <button onClick={() => addToCart(p)}>
                    <IoAddCircleOutline className="text-xl text-[#e7a48b]" />
                  </button>
                </div>
              </div>

              {/* PRICE */}
              <p className="font-semibold text-lg">
                ₹{(p.price * items[p.id]).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* RIGHT - SUMMARY */}
        <div className="w-80 bg-white p-6 rounded-xl shadow-sm h-fit sticky top-24">

          <h2 className="font-semibold text-lg mb-4">Price Details</h2>

          <div className="flex justify-between text-sm mb-2">
            <span>Total Items</span>
            <span>{cartProducts.length}</span>
          </div>

          <div className="flex justify-between text-sm mb-2">
            <span>Total Price</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>

          <div className="border-t my-4"></div>

          <div className="flex justify-between font-semibold text-lg">
            <span>Total Amount</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className="w-full mt-6 bg-[#e7a48b] text-white py-3 rounded-lg font-medium hover:bg-[#d99478] transition"
          >
            PLACE ORDER
          </button>
        </div>

      </div>
    </div>
  );
}