import React from "react";
import { Link } from "react-router-dom";
import { FiStar, FiClock } from "react-icons/fi";

const RestaurantCard = ({ restaurant }) => (
  <Link to={`/restaurants/${restaurant._id}`} className="card overflow-hidden block">
    <div className="relative h-40 w-full overflow-hidden">
      <img
        src={restaurant.image || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"}
        alt={restaurant.name}
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
      {!restaurant.isOpen && (
        <span className="absolute top-2 right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded-full">
          Closed
        </span>
      )}
    </div>
    <div className="p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 truncate">{restaurant.name}</h3>
        <span className="flex items-center gap-1 text-sm text-green-600 font-medium">
          <FiStar className="fill-green-600" /> {restaurant.rating}
        </span>
      </div>
      <p className="text-sm text-gray-500 mt-1 truncate">{restaurant.cuisine?.join(", ")}</p>
      <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
        <span className="flex items-center gap-1"><FiClock /> {restaurant.deliveryTime}</span>
        <span>₹{restaurant.deliveryFee} delivery</span>
      </div>
    </div>
  </Link>
);

export default RestaurantCard;
