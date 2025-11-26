"use client";

import Marquee from "react-fast-marquee";

const brands = [
  { name: "Ami Paris", src: "/images/brands/amiparis.png" },
  { name: "Amiri", src: "/images/brands/amiri.png" },
  { name: "Alexander McQueen", src: "/images/brands/alexandarmcqueen.png" },
  { name: "Anti Social Club", src: "/images/brands/antisocialclub.png" },
  { name: "ASICS", src: "/images/brands/asics.png" },
  { name: "Adidas", src: "/images/brands/adidas.svg" },
  { name: "BAPE", src: "/images/brands/bape.png" },
  { name: "Emporio Armani", src: "/images/brands/armani.png" },
  { name: "Balenciaga", src: "/images/brands/balenciaga.png" },
  { name: "Balman Paris", src: "/images/brands/balman.png" },
  { name: "Bottega Veneta", src: "/images/brands/bottega.png" },
  { name: "Burberry", src: "/images/brands/burberry.png" },
  { name: "Celine", src: "/images/brands/celline.png" },
  { name: "Chloe", src: "/images/brands/chloe.png" },
  { name: "Coach", src: "/images/brands/coach.png" },
  { name: "Casablanca", src: "/images/brands/casablanca.png" },
  { name: "Dior", src: "/images/brands/dior.webp" },
  { name: "Dolce & Gabbana", src: "/images/brands/dolce.png" },
  { name: "Drew House", src: "/images/brands/drew.png" },
  { name: "Essentials", src: "/images/brands/essentials.png" },
  { name: "Eric Emanuel", src: "/images/brands/eric.png" },
  { name: "Fendi", src: "/images/brands/fendi.png" },
  { name: "Ferragamo", src: "/images/brands/ferragamo.png" },
  { name: "Givenchy", src: "/images/brands/givenchy.webp" },
  { name: "Goyard", src: "/images/brands/goyard.png" },
  { name: "Gucci", src: "/images/brands/gucci.png" },
  { name: "Hermes", src: "/images/brands/hermes.png" },
  { name: "Jacquemus", src: "/images/brands/jacquemus.png" },
  { name: "Kenzo", src: "/images/brands/kenzo.png" },
  { name: "Karl Lagerfeld", src: "/images/brands/karl.png" },
  { name: "Michael Kors", src: "/images/brands/kors.png" },
  { name: "Loewe", src: "/images/brands/loewe.png" },
  { name: "Louis Vuitton", src: "/images/brands/lv.svg" },
  { name: "Maison Margiela", src: "/images/brands/maison.png" },
  { name: "Miu Miu", src: "/images/brands/miu.png" },
  { name: "Monchler", src: "/images/brands/moncler.png" },
  { name: "New Balance", src: "/images/brands/newbalance.png" },
  { name: "Nike", src: "/images/brands/nike.png" },
  { name: "Omega", src: "/images/brands/omega.png" },
  { name: "Off-white", src: "/images/brands/offwhite.png" },
  { name: "OVO", src: "/images/brands/ovo.png" },
  { name: "Palm Angels", src: "/images/brands/palmangels.png" },
  { name: "Palace Skateboards", src: "/images/brands/palace.png" },
  { name: "Prada", src: "/images/brands/prada.png" },
  { name: "Ralh Lauren", src: "/images/brands/ralph.webp" },
  { name: "Saint Laurent", src: "/images/brands/saintlauren.png" },
  { name: "Seiko", src: "/images/brands/seiko.png" },
  { name: "Supreme", src: "/images/brands/supreme.png" },
  { name: "Salomon", src: "/images/brands/salomon.png" },
  { name: "Tissot", src: "/images/brands/tissot.png" },
  { name: "Tory Burch", src: "/images/brands/tory.png" },
  { name: "Valentino", src: "/images/brands/valentino.png" },
  { name: "Versace", src: "/images/brands/versace.png" },

];

export default function BrandsRibbon() {
  return (
    <section className="max-w-6xl mx-auto bg-gray-50 py-16 overflow-hidden">
      <h1 className="text-center text-5xl font-bold mb-16 mt-8">Brands at EIE</h1>
      <Marquee
        // pauseOnHover
        gradient={false}
        speed={50}
        className="flex items-center space-x-32"
      >
        {brands.map((brand, idx) => (
          <div key={idx} className="flex-shrink-0 ml-25">
            <img
              src={brand.src}
              alt={brand.name}
              loading="lazy"
              className="h-12 sm:h-16 object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition duration-300"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
