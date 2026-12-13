import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState({}); // { [productId]: quantity }
  const [totalPrice, setTotalPrice] = useState(0);

  const addToCart = (product) => {
    setItems((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }));
    setTotalPrice((prev) => prev + product.price);
  };

  const removeFromCart = (product) => {
    const currentQty = items[product.id] || 0;
    if (currentQty <= 1) {
      setItems((prev) => {
        const updated = { ...prev };
        delete updated[product.id];
        return updated;
      });
    } else {
      setItems((prev) => ({
        ...prev,
        [product.id]: prev[product.id] - 1,
      }));
    }
    setTotalPrice((prev) => Math.max(0, prev - product.price));
  };

  const cartCount = Object.values(items).reduce((sum, q) => sum + q, 0);

  return (
    <CartContext.Provider
      value={{ items, totalPrice, cartCount, addToCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
