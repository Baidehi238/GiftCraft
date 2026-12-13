import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { RiHeartAddLine } from "react-icons/ri";
import { FiGift, FiHeart, FiPackage } from "react-icons/fi";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Personalized Photo Album",
    price: "₹1299",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    category: "Photo Gifts",
  },
  {
    id: 2,
    name: "Custom Name Necklace",
    price: "₹899",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338",
    category: "Jewelry",
  },
  {
    id: 3,
    name: "Scented Candle Set",
    price: "₹599",
    image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6",
    category: "Home Decor",
  },
  {
    id: 4,
    name: "Personalized Coffee Mug",
    price: "₹399",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    category: "Accessories",
  },
  {
    id: 5,
    name: "Luxury Spa Gift Basket",
    price: "₹1899",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4g0cjGlLM0fCg2rdonlKLT6gr1GD7E9d0ng&s",
    category: "Self Care",
  },
  {
    id: 6,
    name: "Custom Illustration Portrait",
    price: "₹2499",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf0sIiPj7iOa-ITDIaVJ00wt97sb6-b0QuLQ&s",
    category: "Art",
  },
];
const features = [
  {
    icon: <FiGift />,
    title: "Personalized Gifts",
    desc: "Every gift can be customized to make it uniquely yours",
  },
  {
    icon: <FiHeart />,
    title: "Made with Love",
    desc: "Handcrafted items created with care and attention to detail",
  },
  {
    icon: <FiPackage />,
    title: "Fast Delivery",
    desc: "Quick and secure shipping to bring joy faster",
  },
];

const HBottom = () => {
  return (
    <div className="bg-[#f6ebe6] py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* TITLE */}
        <h2 className="text-3xl font-bold text-gray-800">Personalized For You</h2>
        <p className="text-gray-500 mt-2">AI-curated gifts based on your preferences</p>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition p-4 text-left"
            >
              {/* IMAGE */}
              <div className="h-48 w-full overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CATEGORY */}
              <span className="text-xs bg-[#f2b6a0] text-white px-3 py-1 rounded-full mt-4 inline-block">
                {item.category}
              </span>

              {/* NAME */}
              <h3 className="font-semibold text-gray-800 mt-2">{item.name}</h3>

              {/* PRICE + CART */}
              <div className="flex items-center justify-between mt-3">
                <p className="font-bold text-gray-800">{item.price}</p>
                <div className="flex items-center gap-2">
                  <button className="bg-[#f2b6a0] p-2 rounded-full text-white hover:scale-105 transition">
                    <FiShoppingCart />
                  </button>
                  <button className="bg-[#f2b6a0] p-2 rounded-full text-white hover:scale-105 transition">
                    <RiHeartAddLine />
                  </button>
                     <button className="bg-[#f2b6a0] p-2 rounded-full text-white hover:scale-105 transition">
                    AR
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BUTTON */}
        <button className="mt-10 border px-6 py-2 rounded-full hover:bg-black hover:text-white transition">
          <Link to="Gifts"> View All Gifts →</Link>
        </button>
      </div>
      <div className="`bg-gradient-to-b` from-[#f6ebe6] to-[#e9c7bd] py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-md rounded-3xl p-10 text-center shadow-sm hover:shadow-lg transition"
            >
              {/* ICON */}
              <div className="w-16 h-16 mx-auto flex items-center justify-center bg-[#f2b6a0] rounded-2xl text-2xl text-gray-800 mb-6">
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HBottom;
