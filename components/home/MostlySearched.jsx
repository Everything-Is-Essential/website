"use client";

const products = [
  {
    name: "HANDBAG",
    category: "Handbags",
    price: "Rs. 79",
    image: "/images/denim-jacket.jpg",
  },
  {
    name: "Perfume",
    category: "Perfumes",
    price: "Rs.120",
    image: "/images/leather-boots.jpg",
  },
  {
    name: "Sneakers",
    category: "Sneakers",
    price: "Rs. 35",
    image: "/images/wool-scarf.jpg",
  },
  {
    name: "Hoodie",
    category: "Hoodies",
    price: "Rs. 59",
    image: "/images/floral-dress.jpg",
  },
  {
    name: "Wallet",
    category: "Accessories",
    price: "Rs. 25",
    image: "/images/slim-tshirt.jpg",
  },
  {
    name: "T-shirt",
    category: "T-shirts",
    price: "Rs. 45",
    image: "/images/chino-pants.jpg",
  },
];

export default function MostlySearched() {
  return (
    <section className="py-20 ">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-16">
          Mostly Searched
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, idx) => (
            <div
              key={idx}
              className="relative group rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500 cursor-pointer"
            >
              {/* Product Image */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500"></div>

              {/* Card Info */}
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold drop-shadow-lg">{product.name}</h3>
                <p className="text-sm drop-shadow-lg">{product.category}</p>
                <p className="mt-2 text-xl font-semibold drop-shadow-lg">{product.price}</p>
              </div>

              {/* Fancy Glass Button */}
              <button className="absolute top-6 right-6 px-4 py-2 bg-white/30 backdrop-blur-md text-white rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:bg-white/50">
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
