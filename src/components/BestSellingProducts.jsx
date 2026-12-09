import React from "react";
import { FaStar, FaRegHeart } from "react-icons/fa";

const products = [
  {
    id: 1,
    name: "Women clothes",
    price: "$90.00",
    oldPrice: "$110.00",
    rating: 4.8,
    reviews: 100,
    image: "/src/images/women.png",
    badge: "SALE",
  },
  {
    id: 2,
    name: "Man clothes",
    price: "$130.00",
    oldPrice: "$180.00",
    rating: 4.6,
    reviews: 96,
    image: "/src/images/man.png",
    badge: "NEW",
  },
  {
    id: 3,
    name: "High Heels",
    price: "$40.00",
    oldPrice: "$60.00",
    rating: 4.7,
    reviews: 80,
    image: "/src/images/highheels.png",
    badge: "",
  },
  {
    id: 4,
    name: "Sunglasses",
    price: "$14.00",
    oldPrice: "$20.00",
    rating: 4.9,
    reviews: 120,
    image: "/src/images/Sunglasses.png",
    badge: "NEW",
  },
  {
    id: 5,
    name: "Watch",
    price: "$250.00",
    oldPrice: "$300.00",
    rating: 4.5,
    reviews: 110,
    image: "/src/images/watch1.jpg",
    badge: "",
  },
  {
    id: 6,
    name: "Headphones",
    price: "$40.00",
    oldPrice: "$600.00",
    rating: 4.8,
    reviews: 98,
    image: "/src/images/Headphone.png",
    badge: "SALE",
  },
  {
    id: 7,
    name: "Prefume",
    price: "$140.00",
    oldPrice: "$180.00",
    rating: 4.9,
    reviews: 100,
    image: "/src/images/Perfume.png",
    badge: "NEW",
  },
  {
    id: 8,
    name: "Sofa",
    price: "$120.00",
    oldPrice: "$150.00",
    rating: 4.8,
    reviews: 110,
    image: "/src/images/Sofa.png",
    badge: "SALE",
  },
];

const BestSellingProducts = () => {
  return (
    <section className="bg-white py-12 px-5 md:px-10 lg:px-16">
      <div className="w-[85vw] mx-auto">
        {/* Heading */}
        <div className="flex items-center mb-8 py-5">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 -translate-x-8">
            Best Selling Products
          </h2>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {products.map((product) => (
            <div key={product.id} className="group">
              {/* product Image */}
              <div className="relative bg-gray-50 rounded-lg overflow-hidden aspect-square right-10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-8 transition duration-500 group-hover:scale-105"
                />

                {/*  Badge  */}
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-red-700/90 text-white text-[8px] px-2 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}

                {/* Favorite */}
                <button
                  type="button"
                  aria-label={"Add $ {product.name} to favorites"}
                  className="absolute top-3 right-3 bg-white rounded-full w-8 h-6 flex items-center justify-center text-gray-600 hover:text-red-700/90 shadow-md cursor-pointer"
                >
                  <FaRegHeart size={17} />
                </button>
              </div>

              {/* Product Details */}
              <div className="pt-3">
                <h3 className="text-sm font-semibold text-gray-800 truncate">
                  {product.name}
                </h3>

                {/* Prices */}
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-sm font-bold text-gray-900">
                    {product.price}
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    {product.oldPrice}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-2">
                  <span className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, index) => (
                      <FaStar key={index} size={12} />
                    ))}
                  </span>

                  <span className="text-xs text-gray-400">
                    {product.rating} ({product.reviews})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellingProducts;
