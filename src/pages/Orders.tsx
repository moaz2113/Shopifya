import React from "react";

const Orders: React.FC = () => {
  const orders = [
    {
      id: "#12345",
      name: "Premium Wireless Headphones",
      price: "$299.99",
      status: "Delivered",
      date: "Sep 15, 2025",
      image: "/assets/image1.jpeg",
    },
    {
      id: "#12346",
      name: "Smart Fitness Watch",
      price: "$249.99",
      status: "Shipped",
      date: "Sep 20, 2025",
      image: "/assets/image2.jpeg",
    },
  ];

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white shadow-md rounded-lg p-6 flex items-center gap-6"
          >
            <img
              src={order.image}
              alt={order.name}
              className="w-32 h-32 object-contain rounded-md border"
            />
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">{order.name}</h2>
                <span className="text-lg font-bold">{order.price}</span>
              </div>
              <p className="text-gray-500 text-sm">Order ID: {order.id}</p>
              <p className="text-gray-500 text-sm">Date: {order.date}</p>
              <p
                className={`mt-2 font-medium ${
                  order.status === "Delivered"
                    ? "text-green-600"
                    : order.status === "Shipped"
                    ? "text-blue-600"
                    : "text-yellow-600"
                }`}
              >
                {order.status}
              </p>
              <button className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
