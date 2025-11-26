"use client";

import { useState } from "react";

const initialPosts = [
  { id: 1, type: "photo", image: "/images/insta1.jpg" },
  { id: 2, type: "reel", video: "/images/insta2.MP4" },
  { id: 3, type: "photo", image: "/images/insta3.jpg" },
  { id: 4, type: "photo", image: "/images/insta4.jpg" },
  { id: 5, type: "photo", image: "/images/insta5.jpg" },
  { id: 6, type: "photo", image: "/images/insta6.jpg" },
  { id: 7, type: "photo", image: "/images/insta7.jpg" },
  { id: 8, type: "photo", image: "/images/insta8.jpg" },
  { id: 9, type: "photo", image: "/images/insta9.jpg" },
];

export default function InstagramGalleryFull() {
  

  return (
    <section className="bg-white">
      <h2 className="text-5xl font-bold font-[cursive] text-center py-20">Gallery</h2>

      {/* Full-width Instagram-like grid */}
      <div className="grid grid-cols-3 gap-0 w-full">
        {initialPosts.map((post) => (
          <div
            key={post.id}
            className="relative group w-full aspect-square overflow-hidden bg-black"
          >
            {post.type === "photo" && (
              <img
                src={post.image}
                alt={`Instagram ${post.id}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            )}

            {post.type === "reel" && post.video && (
              <video
                src={post.video}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
            )}

            {/* Reel badge */}
            {post.type === "reel" && (
              <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                REEL
              </span>
            )}

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>

      <div className="text-center py-8">
        <a
          href="https://instagram.com/everythingisessential_"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-3 bg-gray-800 text-white font-semibold rounded-full shadow-lg hover:bg-gray-900 transition-colors"
        >
          LOAD MORE
        </a>
      </div>

    </section>
  );
}
