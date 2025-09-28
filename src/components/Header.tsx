import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";

const Header: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            Shopifya
          </Link>
          <nav className="flex space-x-6">
            <Link to="/products" className="text-gray-700 hover:text-blue-600">
              Products
            </Link>
            <Link to="/wishlist" className="text-gray-700 hover:text-blue-600">
              Wishlist
            </Link>
            <Link to="/cart" className="text-gray-700 hover:text-blue-600">
              Cart
            </Link>
          </nav>
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/wishlist" className="text-gray-700 hover:text-blue-600">
            <Heart className="w-5 h-5" />
          </Link>
          <Link to="/cart" className="text-gray-700 hover:text-blue-600">
            <ShoppingCart className="w-5 h-5" />
          </Link>
          <button
            onClick={handleLogout}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
