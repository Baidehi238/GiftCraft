import React, { useState } from "react";

const ChatBot = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Chatbot Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 bg-pink-500 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-pink-600"
      >
        💬
      </button>

      {/* Chat Box */}
      {open && (
        <div className="fixed bottom-20 right-5 w-[320px] `h-[420px]` bg-white shadow-2xl rounded-2xl flex flex-col overflow-hidden">
          
          {/* Header */}
          <div className="bg-pink-500 text-white p-3 flex justify-between items-center">
            <span className="font-semibold">Chatbot</span>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>

          {/* Messages Area (UI only) */}
          <div className="flex-1 p-3 space-y-2 overflow-y-auto">
            <div className="bg-gray-200 px-3 py-2 rounded-lg w-fit">
              Hello! 👋
            </div>
            <div className="bg-pink-500 text-white px-3 py-2 rounded-lg w-fit ml-auto">
              Hi!
            </div>
          </div>

          {/* Input Area */}
          <div className="p-3 border-t flex gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 border rounded-lg px-2 py-1 outline-none"
            />
            <button className="bg-pink-500 text-white px-3 rounded-lg">
              Send
            </button>
          </div>

        </div>
      )}
    </>
  );
};

export default ChatBot;