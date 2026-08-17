import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiUser, FiSearch, FiMenu, FiX, FiHeart } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { cart } = useCart();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const itemCount = cart.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-40">
      <div className="page-container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-primary">
          🍔 FoodHub
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search restaurants or food..."
              className="input-field pl-10"
            />
          </div>
        </form>

        <div className="hidden md:flex items-center gap-5">
          <Link to="/restaurants" className="text-gray-700 hover:text-primary font-medium">
            Restaurants
          </Link>
          {isAuthenticated && (
            <Link to="/favorites" className="text-gray-700 hover:text-primary">
              <FiHeart size={20} />
            </Link>
          )}
          <Link to="/cart" className="relative text-gray-700 hover:text-primary">
            <FiShoppingCart size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link to="/dashboard" className="flex items-center gap-1 text-gray-700 hover:text-primary font-medium">
                <FiUser /> {user?.name?.split(" ")[0]}
              </Link>
              <button onClick={logout} className="btn-outline py-1.5 px-3 text-sm">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary py-1.5 px-4 text-sm">
              Login
            </Link>
          )}
        </div>

        <button className="md:hidden text-gray-700" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              className="input-field pl-10"
            />
          </form>
          <Link to="/restaurants" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium">
            Restaurants
          </Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium">
            Cart ({itemCount})
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium">
                Dashboard
              </Link>
              <Link to="/favorites" onClick={() => setMenuOpen(false)} className="block text-gray-700 font-medium">
                Favorites
              </Link>
              <button onClick={logout} className="btn-outline w-full text-sm">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-primary block text-center text-sm">
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
