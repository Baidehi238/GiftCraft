import React from "react";

const categories = [
  { icon: "📷", name: "Photo Gifts", items: 2 },
  { icon: "💎", name: "Jewelry", items: 1 },
  { icon: "🏠", name: "Home Decor", items: 3 },
  { icon: "🧘‍♀️", name: "Self Care", items: 1 },
  { icon: "🎨", name: "Art", items: 1 },
  { icon: "⌚", name: "Accessories", items: 2 },
  { icon: "🍫", name: "Food", items: 1 },
  { icon: "📓", name: "Stationery", items: 1 },
];

const Categories = () => {
  return (
    <div className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* TITLE */}
        <h2 className="text-4xl font-bold text-gray-800">
          Shop by Category
        </h2>
        <p className="text-gray-500 mt-3">
          Find the perfect gift for every occasion
        </p>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="bg-[#e8c2b8] rounded-3xl p-8 flex flex-col items-center justify-center hover:shadow-lg transition cursor-pointer"
            >
              {/* ICON */}
              <div className="text-4xl mb-4">{cat.icon}</div>

              {/* NAME */}
              <h3 className="text-lg font-semibold text-gray-800">
                {cat.name}
              </h3>

              {/* ITEMS */}
              <p className="text-gray-500 text-sm mt-1">
                {cat.items} items
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;