import React, { useState } from "react";
import { FaHeart, FaTimes } from "react-icons/fa";

const Wishlist: React.FC = () => {
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: "Ergonomic Office Chair",
      brand: "ComfortPro",
      category: "Furniture",
      price: 449.99,
      oldPrice: 599.99,
      discount: "25% OFF",
      stock: true,
      addedOn: "9/9/2025",
      image: "/assets/image1.jpeg",
    },
    {
      id: 2,
      name: "Premium Wireless Headphones",
      brand: "AudioTech",
      category: "Electronics",
      price: 299.99,
      oldPrice: 399.99,
      discount: "25% OFF",
      stock: true,
      addedOn: "9/9/2025",
      image: "/assets/image2.jpeg",
    },
    {
      id: 3,
      name: "Smart Fitness Watch",
      brand: "FitTrack",
      category: "Electronics",
      price: 249.99,
      oldPrice: 349.99,
      discount: "29% OFF",
      stock: true,
      addedOn: "9/9/2025",
      image: "/assets/image3.jpeg",
    },
  ]);

  const removeFromWishlist = (id: number) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {wishlist.length > 0 ? (
          <>
            <div className="flex items-center gap-2 mb-6">
              <FaHeart className="text-red-500 text-2xl" />
              <h1 className="text-2xl font-bold">My Wishlist</h1>
            </div>
            <p className="text-gray-600 mb-6">{wishlist.length} saved items</p>

            <div className="grid md:grid-cols-3 gap-6">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden relative"
                >
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    {item.discount}
                  </span>
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-200"
                  >
                    <FaTimes className="text-gray-600" />
                  </button>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-gray-500 text-sm">
                      {item.brand} • {item.category}
                    </p>
                    <h2 className="font-semibold text-lg">{item.name}</h2>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-lg font-bold text-gray-900">
                        ${item.price}
                      </span>
                      <span className="text-sm line-through text-gray-500">
                        ${item.oldPrice}
                      </span>
                    </div>
                    <p className="text-green-600 text-sm font-medium">
                      {item.stock ? "In Stock" : "Out of Stock"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Added on {item.addedOn}
                    </p>
                    <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded flex items-center justify-center gap-2">
                      🛒 Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-8">
              <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
                Continue Shopping
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <FaHeart className="text-gray-400 text-6xl mb-4" />
            <h2 className="text-2xl font-bold mb-2">Your Wishlist is Empty</h2>
            <p className="text-gray-500 mb-6 text-center">
              Save products you love for later by clicking the heart icon on any
              product.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
              Discover Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
