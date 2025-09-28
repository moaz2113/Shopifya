import React from "react";

export default function Register() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col justify-between">
      <header className="flex items-center justify-between px-8 py-4 bg-gray-50">
        <h1 className="text-2xl font-bold text-blue-600">Shopifya</h1>
        <a
          href="/login"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Sign In
        </a>
      </header>

      <main className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-center mb-2 text-gray-900">
            Create Your Account
          </h2>
          <p className="text-center text-gray-600 mb-6">
            Or{" "}
            <a href="/login" className="text-blue-600 hover:underline">
              sign in to your existing account
            </a>
          </p>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Create a password"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                rePassword
              </label>
              <input
                type="password"
                placeholder="Create a password"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center space-x-2">
              <input type="checkbox" className="w-4 h-4 border rounded" />
              <label className="text-sm text-gray-600">
                I agree with the{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  terms and conditions
                </a>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition"
            >
              Create Account
            </button>
          </form>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-300 px-8 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-lg font-bold text-white mb-3">Shopifya</h2>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Voluptatum quae aliquam ea nobis dolorum aperiam mollitia ipsam
              minima dolor reprehenderit.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/products" className="hover:underline">
                  Products
                </a>
              </li>
              <li>
                <a href="/cart" className="hover:underline">
                  Cart
                </a>
              </li>
              <li>
                <a href="/wishlist" className="hover:underline">
                  Wishlist
                </a>
              </li>
              <li>
                <a href="/orders" className="hover:underline">
                  Orders
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-3">Contact US</h3>
            <ul className="space-y-2 text-sm">
              <li>📧 support@shopifya.com</li>
              <li>📞 +1 (555) 123-456</li>
              <li>📍 123 Commerce St, NY</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
