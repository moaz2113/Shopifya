import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Shopifya</h3>
          <p className="text-gray-400">
            Your one-stop destination for premium products. We offer quality
            items with exceptional customer service and fast delivery.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#">Products</a></li>
            <li><a href="#">Cart</a></li>
            <li><a href="#">Wishlist</a></li>
            <li><a href="#">My Orders</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="flex items-center mb-2 text-gray-400">
            <i className="fas fa-envelope mr-2 text-blue-400"></i>
            support@shopifya.com
          </p>
          <p className="flex items-center mb-2 text-gray-400">
            <i className="fas fa-phone mr-2 text-blue-400"></i>
            +1 (555) 123-4567
          </p>
          <p className="flex items-center text-gray-400">
            <i className="fas fa-map-marker-alt mr-2 text-blue-400"></i>
            123 Commerce St, NY
          </p>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Shopifya. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
