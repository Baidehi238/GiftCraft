import React from "react";
import { Heart, Sparkles, Package, Users } from "lucide-react";

const GiftLoveSection = () => {
  return (
    <div className="w-full bg-gray-100">

      {/* HERO SECTION */}
      <div className="bg-gradient-to-b from-[#FBF0EC] to-[#FEE1D7] py-16 text-center">
        <p className="inline-flex items-center gap-2 bg-[#FDF6F6] px-4 py-1 rounded-full shadow-sm text-sm text-gray-600">
  ✨ About GiftLove
</p>

        <h1 className="text-4xl font-bold text-gray-800">
          Gifts That Create
        </h1>
        <h2 className="text-4xl font-bold text-[#FED8CE] mt-2">
          Lasting Memories
        </h2>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          We believe every gift tells a story. With AI-powered personalization,
          we help you find presents that truly matter.
        </p>
      </div>

      {/* FEATURES SECTION */}
      <div className="py-16 px-6 bg-[#FAF3F0] grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">

        {/* CARD 1 */}
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <div className="bg-[#FEDFDE] w-12 h-12 flex items-center justify-center rounded-xl mx-auto mb-4">
            <Heart className="text-black" />
          </div>
          <h3 className="font-semibold text-lg">Made with Love</h3>
          <p className="text-gray-500 text-sm mt-2">
            Every product is carefully curated with attention to detail
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <div className="bg-[#FEDFDE] w-12 h-12 flex items-center justify-center rounded-xl mx-auto mb-4">
            <Sparkles className="text-black" />
          </div>
          <h3 className="font-semibold text-lg">AI-Powered</h3>
          <p className="text-gray-500 text-sm mt-2">
            Smart recommendations to find the perfect gift
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <div className="bg-[#FEDFDE] w-12 h-12 flex items-center justify-center rounded-xl mx-auto mb-4">
            <Package className="text-black" />
          </div>
          <h3 className="font-semibold text-lg">Quality Assured</h3>
          <p className="text-gray-500 text-sm mt-2">
            Premium products from trusted artisans and brands
          </p>
        </div>

        {/* CARD 4 */}
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <div className="bg-[#FEDFDE] w-12 h-12 flex items-center justify-center rounded-xl mx-auto mb-4">
            <Users className="text-black" />
          </div>
          <h3 className="font-semibold text-lg">Customer First</h3>
          <p className="text-gray-500 text-sm mt-2">
            Your satisfaction is our top priority
          </p>
        </div>

      </div>

      {/* MISSION SECTION */}
      <div className="bg-[#FFFFFF] py-16 text-center px-6">
        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          At GiftLove, we're on a mission to make gift-giving meaningful and
          stress-free. By combining traditional craftsmanship with modern AI
          technology, we help you discover gifts that perfectly express your
          feelings.
        </p>
      </div>

    </div>
  );
};

export default GiftLoveSection;