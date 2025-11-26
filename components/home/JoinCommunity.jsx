"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function JoinCommunity() {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Section Heading */}
        <h2 className="text-4xl font-extrabold text-gray-800 mb-6">
          Join Our Community
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-lg mb-12">
          Be part of our exclusive WhatsApp community and get the latest updates, offers, and style tips directly from our fashion experts.
        </p>

        {/* WhatsApp Button */}
        <a
          href="https://chat.whatsapp.com/GmQX7TEB6LtA4wj8DXS7g1?mode=wwt" // Replace with your WhatsApp group link
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-4 px-8 py-4 bg-green-600 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
        >
          <FaWhatsapp className="w-6 h-6" />
          Join Our WhatsApp Community
        </a>
      </div>
    </section>
  );
}
