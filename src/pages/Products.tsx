// src/pages/Products.tsx
import React from "react";
import { useCart } from "../context/CartContext";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

const Products: React.FC = () => {
  const { addItem } = useCart();

  const products: Product[] = [
    { id: 1, name: "Premium Wireless Headphones", price: 299.99, image: "/assets/image1.jpeg" },
    { id: 2, name: "Smart Fitness Watch", price: 249.99, image: "/assets/image2.jpeg" },
    { id: 3, name: "Premium Coffee Maker", price: 189.99, image: "/assets/image3.jpeg" },
  ];

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6 text-center">All Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white shadow rounded-lg p-4 text-center hover:shadow-lg transition">
            <div className="w-full h-40 mb-3 flex items-center justify-center bg-gray-100 rounded">
              <img
                src={product.image}
                alt={product.name}
                className="h-full object-cover rounded"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/assets/fallback.png";
                }}
              />
            </div>
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price.toFixed(2)}</p>
            <button
              onClick={() => handleAddToCart(product)}
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
