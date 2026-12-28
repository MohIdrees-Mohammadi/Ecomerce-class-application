import React from 'react'
import { FaStar, FaRegHeart } from 'react-icons/fa'

const products = [
  {
    id: 1,
    name: "Leather Handbag",
    price: "$89.00",
    oldPrice: "$120.00",
    rating: 4.8,
    reviews: 120,
    image: "/src/images/pic1.png",
    badge: "SALE"
  },

  {
    id: 2,
    name: "Classic Watch",
    price: "$120.00",
    oldPrice: "$150.00",
    rating: 4.9,
    reviews: 85,
    image: "/src/images/pic2.png",
    badge: ""
  },

  {
    id: 3,
    name: "White Sneakers",
    price: "$45.00",
    oldPrice: "$60.00",
    rating: 4.7,
    reviews: 95,
    image: "/src/images/pic3.png",
    badge: "NEW"
  },

  {
    id: 4,
    name: "Men's Shirt",
    price: "$79.00",
    oldPrice: "$100.00",
    rating: 4.8,
    reviews: 70,
    image: "/src/images/men-shirt.jpg",
    badge: ""
  },

  {
    id: 5,
    name: "Sunglasses",
    price: "$35.00",
    oldPrice: "$49.00",
    rating: 4.6,
    reviews: 110,
    image: "/src/images/glasses.jpg",
    badge: ""
  },

  {
    id: 6,
    name: "Perfume",
    price: "$65.00",
    oldPrice: "$85.00",
    rating: 4.9,
    reviews: 140,
    image: "/src/images/perfume.jpg",
    badge: ""
  }
]

const ShopbyCategory = () => {
  return (
    <section className="bg-white py-12 px-5 md:px-10">

  <div className="w-full">
        {/* Heading */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Shop by Category
            </h2>
          </div>

          <button className="text-sm font-semibold text-gray-700 hover:text-amber-700 transition-all duration-300 cursor-pointer">
            View All →
          </button>

        </div>

        {/* Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3  w-full">
          {products.map((product) => (
            <div key={product.id} className="group">

              {/* Product Image */}
              <div className="relative bg-gray-50 rounded-lg overflow-hidden w-full aspect-square ">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-8 transition duration-500 group-hover:scale-105" />

                {/* Product Badge */}
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-red-700 text-white text-[10px] px-2 py-1 rounded-full">
                    {product.badge}
                  </span>
                )}

                {/* Favorite Icon */}
                <button
                  type="button"
                  aria-label={`Add ${product.name} to favorites`}
                  className="absolute top-3 right-3 bg-white rounded-full w-8 h-8 flex items-center justify-center text-gray-600 hover:text-red-500 shadow-sm"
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
                    ({product.reviews})
                  </span>
      </div>
    </div>
 </div>
 ))}

        </div>

      </div>

    </section>
  )
}

export default ShopbyCategory
