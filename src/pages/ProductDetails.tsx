import React from "react";
import { useParams, Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    description:
      "High-quality wireless headphones with noise cancellation and long-lasting battery life.",
    price: 199.99,
    image: "/assets/image1.jpeg",
    related: [
      { id: 2, name: "Smart Fitness Watch", price: 249.99, image: "/assets/image2.jpeg" },
      { id: 3, name: "Premium Coffee Maker", price: 189.99, image: "/assets/image3.jpeg" },
    ],
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    description: "Track your workouts, heart rate, and sleep with this stylish smartwatch.",
    price: 249.99,
    image: "/assets/image2.jpeg",
    related: [
      { id: 1, name: "Premium Wireless Headphones", price: 199.99, image: "/assets/image1.jpeg" },
      { id: 3, name: "Premium Coffee Maker", price: 189.99, image: "/assets/image3.jpeg" },
    ],
  },
  {
    id: 3,
    name: "Premium Coffee Maker",
    description: "Automatic coffee maker with modern design and perfect brewing experience.",
    price: 189.99,
    image: "/assets/image3.jpeg",
    related: [
      { id: 1, name: "Premium Wireless Headphones", price: 199.99, image: "/assets/image1.jpeg" },
      { id: 2, name: "Smart Fitness Watch", price: 249.99, image: "/assets/image2.jpeg" },
    ],
  },
];

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2 className="text-center text-red-500 text-2xl">Product Not Found</h2>;
  }

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <img
          src={product.image}
          alt={product.name}
          className="rounded-xl shadow-lg w-full object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <p className="text-2xl font-semibold text-green-600 mb-6">${product.price}</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {product.related.map((rel) => (
            <Link
              key={rel.id}
              to={`/products/${rel.id}`}
              className="border rounded-lg p-4 shadow-md hover:shadow-lg transition"
            >
              <img
                src={rel.image}
                alt={rel.name}
                className="rounded-md mb-4 w-full h-40 object-cover"
              />
              <h3 className="text-lg font-semibold">{rel.name}</h3>
              <p className="text-green-600 font-bold">${rel.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
