import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 px-6">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Discover Amazing{" "}
                <span className="text-yellow-400">Products</span>
              </h1>
              <p className="text-lg mb-6">
                Shop the latest trends with unbeatable prices and exceptional
                quality. Your perfect shopping experience starts here.
              </p>
              <div className="space-x-4">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition">
                  Shop Now
                </button>
                <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition">
                  View Electronics
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/assets/image1.jpeg"
                alt="Product 1"
                className="w-full h-56 object-cover rounded-lg shadow-lg"
              />
              <img
                src="/assets/image2.jpeg"
                alt="Product 2"
                className="w-full h-56 object-cover rounded-lg shadow-lg"
              />
              <img
                src="/assets/image3.jpeg"
                alt="Product 3"
                className="w-full h-56 object-cover rounded-lg shadow-lg"
              />
              <img
                src="/assets/image4.jpeg"
                alt="Product 4"
                className="w-full h-56 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </section>

        <section className="py-16 text-center">
          <h2 className="text-2xl font-bold mb-6">Why Choose Shopifya?</h2>
          <p className="text-gray-600 mb-10">
            We’re committed to providing you with the best shopping experience
            possible
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 container mx-auto px-6">
            <div className="bg-white shadow rounded-lg p-6">
              <i className="fas fa-shipping-fast text-blue-600 text-4xl mb-4"></i>
              <h3 className="font-semibold">Free Shipping</h3>
              <p className="text-gray-500 text-sm">
                Free shipping on orders over $50
              </p>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
              <i className="fas fa-lock text-blue-600 text-4xl mb-4"></i>
              <h3 className="font-semibold">Secure Payment</h3>
              <p className="text-gray-500 text-sm">
                100% secure payment processing
              </p>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
              <i className="fas fa-headset text-blue-600 text-4xl mb-4"></i>
              <h3 className="font-semibold">24/7 Support</h3>
              <p className="text-gray-500 text-sm">
                Round-the-clock customer support
              </p>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl font-bold text-center mb-4">
              Featured Products
            </h2>
            <p className="text-center text-gray-600 mb-10">
              Discover our handpicked selection of premium products
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <Link to="/products/1">
                <div className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition relative cursor-pointer">
                  <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                    25% OFF
                  </span>
                  <img
                    src="/assets/image1.jpeg"
                    alt="Headphones"
                    className="w-full h-48 object-cover rounded mb-3"
                  />
                  <h3 className="font-semibold">
                    Premium Wireless Headphones
                  </h3>
                  <p className="text-gray-600">
                    $299.99 <span className="line-through">$399.99</span>
                  </p>
                </div>
              </Link>

              <Link to="/products/2">
                <div className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition relative cursor-pointer">
                  <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                    29% OFF
                  </span>
                  <img
                    src="/assets/image2.jpeg"
                    alt="Watch"
                    className="w-full h-48 object-cover rounded mb-3"
                  />
                  <h3 className="font-semibold">Smart Fitness Watch</h3>
                  <p className="text-gray-600">
                    $249.99 <span className="line-through">$349.99</span>
                  </p>
                </div>
              </Link>

              <Link to="/products/3">
                <div className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition cursor-pointer">
                  <img
                    src="/assets/image3.jpeg"
                    alt="Coffee Maker"
                    className="w-full h-48 object-cover rounded mb-3"
                  />
                  <h3 className="font-semibold">Premium Coffee Maker</h3>
                  <p className="text-gray-600">$189.99</p>
                </div>
              </Link>

              <Link to="/products/4">
                <div className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition relative cursor-pointer">
                  <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                    25% OFF
                  </span>
                  <img
                    src="/assets/image4.jpeg"
                    alt="Office Chair"
                    className="w-full h-48 object-cover rounded mb-3"
                  />
                  <h3 className="font-semibold">Ergonomic Office Chair</h3>
                  <p className="text-gray-600">
                    $449.99 <span className="line-through">$599.99</span>
                  </p>
                </div>
              </Link>
            </div>

            <div className="text-center mt-10">
              <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
                View All Products
              </button>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Ready to Start Shopping?
          </h2>
          <p className="mb-6">
            Join thousands of satisfied customers and discover amazing deals
            today
          </p>
          <div className="space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition">
              Create Account
            </button>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition">
              Browse Products
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
