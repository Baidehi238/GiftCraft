import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-[#f6efec] min-h-screen py-12 px-4">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800">
          Get in Touch
        </h1>
        <p className="text-gray-500 mt-2">
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      {/* Layout */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {/* LEFT SIDE */}
        <div className="space-y-6">

          {/* Contact Info Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold mb-6 text-gray-800">
              Contact Information
            </h2>

            <div className="space-y-5">

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="bg-[#f3d6cf] p-3 rounded-lg">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="font-medium text-gray-700">Email</p>
                  <p className="text-gray-500 text-sm">support@giftlove.com</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="bg-[#f3d6cf] p-3 rounded-lg">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="font-medium text-gray-700">Phone</p>
                  <p className="text-gray-500 text-sm">+91 98765 43210</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="bg-[#f3d6cf] p-3 rounded-lg">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-medium text-gray-700">Address</p>
                  <p className="text-gray-500 text-sm">
                    123 Gift Street, Love Avenue <br />
                    New Delhi, India 110001
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-[#f4dad3] rounded-2xl p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-3">
              Business Hours
            </h2>
            <p className="text-sm text-gray-700">
              Monday - Friday: 9:00 AM - 6:00 PM <br />
              Saturday: 10:00 AM - 4:00 PM <br />
              Sunday: Closed
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-6">
            Send us a Message
          </h2>

          <form className="space-y-5">

            {/* Name */}
            <div>
              <label className="text-sm text-gray-600">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#FFD6C9]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#FFD6C9]"
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-sm text-gray-600">Message</label>
              <textarea
                rows="4"
                placeholder="How can we help you?"
                className="w-full mt-1 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[#FFD6C9]"
              ></textarea>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-[#2d2d2d] text-white py-3 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              Send Message <Send size={16} />
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;