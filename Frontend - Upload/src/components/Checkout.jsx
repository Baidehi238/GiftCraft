import React, { useState } from "react";
import { useCart } from "./CartContext";

export default function Checkout() {
  const { totalPrice } = useCart();

  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState("UPI"); // ✅ NEW

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex justify-center">
      <div className="w-full max-w-md">

        {/* HEADER */}
        <div className="bg-white p-4 rounded-xl shadow mb-4">
          <h1 className="text-lg font-semibold">Checkout</h1>
        </div>

        {/* STEP 1 - ADDRESS */}
        {step === 1 && (
          <div className="bg-white p-4 rounded-xl shadow space-y-4">

            <h2 className="font-semibold">Delivery Details</h2>

            <div className="bg-gray-50 p-3 rounded-lg border">
              <p className="font-medium">Deliver To</p>

              <input
                className="w-full border p-2 mt-2 rounded"
                placeholder="Full Name"
              />
              <input
                className="w-full border p-2 mt-2 rounded"
                placeholder="Address"
              />
              <input
                className="w-full border p-2 mt-2 rounded"
                placeholder="Phone Number"
              />
            </div>

            {/* Shipping */}
            <div className="border p-3 rounded-lg flex justify-between items-center">
              <div>
                <p className="font-medium">Shipping</p>
                <p className="text-sm text-green-600">Free Shipping</p>
              </div>
              <span className="text-sm">Free</span>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-[#e7a48b] text-white py-3 rounded-lg font-medium"
            >
              Continue to Payment
            </button>
          </div>
        )}

        {/* STEP 2 - PAYMENT */}
        {step === 2 && (
          <div className="bg-white p-4 rounded-xl shadow space-y-4">

            <h2 className="font-semibold">Payment Options</h2>

            {[
              "UPI",
              "Debit / Credit Card",
              "Wallets",
              "Cash on Delivery"
            ].map((method) => (
              <div
                key={method}
                onClick={() => setPayment(method)} // ✅ CLICKABLE
                className={`border rounded-lg p-3 flex justify-between items-center cursor-pointer transition
                  ${
                    payment === method
                      ? "border-green-600 bg-green-50"
                      : "hover:border-gray-400"
                  }`}
              >
                <span className="font-medium">{method}</span>
                <span>₹{totalPrice}</span>
              </div>
            ))}

            <button
              onClick={() => setStep(3)}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-medium"
            >
              Place Order
            </button>
          </div>
        )}

        {/* STEP 3 - SUCCESS */}
        {step === 3 && (
          <div className="bg-white p-6 rounded-xl shadow text-center">

            <h2 className="text-xl font-semibold text-green-600">
              🎉 Order Placed Successfully!
            </h2>

            <p className="mt-2 text-gray-600">
              Your order will be delivered soon.
            </p>

            <p className="mt-4 font-bold text-lg">
              Total Paid: ₹{totalPrice}
            </p>

            {/* Optional: show selected payment */}
            <p className="mt-2 text-sm text-gray-500">
              Payment Method: {payment}
            </p>

          </div>
        )}
      </div>
    </div>
  );
}