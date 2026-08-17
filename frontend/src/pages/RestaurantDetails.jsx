import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiStar, FiClock, FiMapPin } from "react-icons/fi";
import * as restaurantService from "../services/restaurantService";
import * as foodService from "../services/foodService";
import FoodCard from "../components/FoodCard";
import Loading from "../components/Loading";

const RestaurantDetails = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [r, f] = await Promise.all([
          restaurantService.getRestaurantById(id),
          foodService.getFoods({ restaurant: id }),
        ]);
        setRestaurant(r);
        setFoods(f);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loading />;
  if (!restaurant) return <p className="text-center py-16 text-gray-500">Restaurant not found.</p>;

  const categories = ["All", ...new Set(foods.map((f) => f.category))];
  const filteredFoods = activeCategory === "All" ? foods : foods.filter((f) => f.category === activeCategory);

  return (
    <div>
      <div className="h-56 w-full relative">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="page-container pb-6 text-white">
            <h1 className="text-3xl font-bold">{restaurant.name}</h1>
            <p className="text-sm text-gray-200 mt-1">{restaurant.description}</p>
          </div>
        </div>
      </div>

      <div className="page-container py-6">
        <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-6">
          <span className="flex items-center gap-1"><FiStar className="text-green-600" /> {restaurant.rating} rating</span>
          <span className="flex items-center gap-1"><FiClock /> {restaurant.deliveryTime}</span>
          <span className="flex items-center gap-1"><FiMapPin /> {restaurant.address}</span>
          <span>₹{restaurant.deliveryFee} delivery · Min order ₹{restaurant.minimumOrder}</span>
          {!restaurant.isOpen && <span className="text-red-600 font-medium">Currently Closed</span>}
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 mb-6">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border ${
                activeCategory === c ? "bg-primary text-white border-primary" : "bg-white text-gray-700"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filteredFoods.map((f) => <FoodCard key={f._id} food={f} />)}
        </div>
        {filteredFoods.length === 0 && <p className="text-gray-500 text-center py-10">No items in this category.</p>}
      </div>
    </div>
  );
};

export default RestaurantDetails;
