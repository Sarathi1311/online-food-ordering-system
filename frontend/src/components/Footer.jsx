import React from "react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-secondary text-gray-300 mt-16">
    <div className="page-container py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-white text-xl font-bold mb-3">🍔 FoodHub</h3>
        <p className="text-sm text-gray-400">
          Delicious food, delivered fast. Your favourite restaurants, all in one place.
        </p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-3">Company</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/" className="hover:text-primary">About Us</Link></li>
          <li><Link to="/restaurants" className="hover:text-primary">Restaurants</Link></li>
          <li><Link to="/" className="hover:text-primary">Careers</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-3">Support</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/" className="hover:text-primary">Help Center</Link></li>
          <li><Link to="/" className="hover:text-primary">Contact Us</Link></li>
          <li><Link to="/" className="hover:text-primary">Terms & Privacy</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-3">Get the app</h4>
        <p className="text-sm text-gray-400">Order food faster with the FoodHub app (coming soon).</p>
      </div>
    </div>
    <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-500">
      © {new Date().getFullYear()} FoodHub. Built for internship demonstration purposes.
    </div>
  </footer>
);

export default Footer;
