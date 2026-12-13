import React from "react";
import Categories from "./Categories";
import HBottom from "./Hbottom";
import { Link } from "react-router-dom"
import ChatBot from "./ChatBot"

const Home = () => {
  return (
    <>
    
    <div className="min-h-screen bg-[#f6ebe6] flex items-center justify-center px-6">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        {/* LEFT CONTENT */}
        <div>
          <span className="bg-white text-sm px-4 py-2 rounded-full shadow-sm text-gray-600">
            ✨ AI-Powered Gift Recommendations
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight text-gray-800">
            Gifts That <br />
            <span className="text-[#f2b6a0]">Speak Love</span>
          </h1>

          <p className="text-gray-500 mt-6 max-w-md">
            Discover personalized gifts that create lasting memories. Let our AI
            help you find the perfect present.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-8">
            <button className="bg-black text-white px-6 py-3 rounded-full flex items-center gap-2 hover:opacity-90">
             <Link to="Gifts"> Explore Gifts →</Link>
            </button>

            <button className="border border-gray-400 px-6 py-3 rounded-full flex items-center gap-2 hover:bg-black hover:text-white
             transition">
             <Link to="AiAssistent"> Try AI Assistant ✨</Link>
            </button>
          </div>

          {/* STATS */}
          <div className="flex gap-10 mt-10 text-gray-700">
            <div>
              <h2 className="text-2xl font-bold">500+</h2>
              <p className="text-sm text-gray-500">Happy Customers</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">100+</h2>
              <p className="text-sm text-gray-500">Unique Gifts</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">4.9</h2>
              <p className="text-sm text-gray-500">Average Rating</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <div className="bg-[#f1d6cc] p-10 rounded-full shadow-lg">
            <img
              src="https://pngimg.com/uploads/gift/gift_PNG100243.png"
              alt="gift"
              className="`w-[300px] md:w-[400px]`"
            />
          </div>
        </div>
      </div>
    </div>
    <Categories/>
    <HBottom/>
    <ChatBot/>
    </>
  );
};

export default Home;
