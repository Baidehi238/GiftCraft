import React from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import { RiHeartAddLine } from "react-icons/ri";
import { useCart } from "./CartContext";

const NavBar = () => {
  const { cartCount } = useCart();

  return (
    <nav className="w-full bg-white border-b shadow-sm px-6 py-3">
      <div className="flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 bg-pink-200 rounded-full flex items-center justify-center">
            ✨
          </div>
          <h1 className="text-lg font-semibold">GiftLove</h1>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6 text-gray-600">
          <Link to="/home" className="hover:text-black">Home</Link>
          <Link to="/shop" className="hover:text-black">Shop</Link>
          <Link to="/about" className="hover:text-black">About</Link>
          <Link to="/contact" className="hover:text-black">Contact</Link>
        </div>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center bg-gray-100 px-3 py-2 rounded-full w-64">
          <FiSearch className="text-gray-400" />
          <input
            type="text"
            placeholder="Search gifts..."
            className="bg-transparent outline-none ml-2 text-sm w-full"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Wishlist */}
          <Link to="/wishlist">
            <RiHeartAddLine className="text-xl text-gray-600 hover:text-[#e7a48b]" />
          </Link>

          <Link to="/Cart" className="relative">
            <FiShoppingCart className="text-xl text-gray-600 hover:text-[#e7a48b]" />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#e7a48b] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Login / Signup */}
          <div className="hidden sm:flex items-center gap-1 text-sm border px-3 py-1.5 rounded-full hover:bg-gray-100">
            <FiUser />
            <Link to="/login" className="hover:text-[#e7a48b]">Login</Link>
            <span>/</span>
            <Link to="/signup" className="hover:text-[#e7a48b]">Signup</Link>
          </div>

        </div>

      </div>
    </nav>
  );
};

export default NavBar;
