import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch, FiTruck, FiClock, FiShield } from "react-icons/fi";
import * as restaurantService from "../services/restaurantService";
import * as foodService from "../services/foodService";
import RestaurantCard from "../components/RestaurantCard";
import FoodCard from "../components/FoodCard";
import Loading from "../components/Loading";

const categoryTiles = ["Pizza", "Burger", "Biryani", "Indian", "Chinese", "Desserts", "Beverages", "Snacks"];

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [popularFoods, setPopularFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const [rest, foods] = await Promise.all([
          restaurantService.getRestaurants({ sort: "rating" }),
          foodService.getFoods({ sort: "rating" }),
        ]);
        setRestaurants(rest.slice(0, 8));
        setPopularFoods(foods.slice(0, 8));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-orange-400 text-white">
        <div className="page-container py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Craving something delicious?</h1>
          <p className="text-lg text-orange-50 mb-8">Order from your favourite restaurants, delivered fast.</p>
          <form onSubmit={handleSearch} className="max-w-xl mx-auto flex bg-white rounded-2xl overflow-hidden shadow-lg">
            <span className="flex items-center pl-4 text-gray-400"><FiSearch size={20} /></span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search for restaurants or dishes..."
              className="flex-1 px-3 py-3 text-gray-800 focus:outline-none"
            />
            <button type="submit" className="bg-secondary px-6 font-semibold">Search</button>
          </form>
        </div>
      </section>

      <section className="page-container py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <FiTruck size={22} />, title: "Fast Delivery", desc: "Hot food, delivered quick" },
            { icon: <FiClock size={22} />, title: "Live Tracking", desc: "Track your order in real time" },
            { icon: <FiShield size={22} />, title: "Secure Payments", desc: "Pay safely, every time" },
            { icon: <FiSearch size={22} />, title: "Wide Choice", desc: "Restaurants across every cuisine" },
          ].map((f) => (
            <div key={f.title} className="card p-4 text-center">
              <div className="text-primary flex justify-center mb-2">{f.icon}</div>
              <h4 className="font-semibold text-sm">{f.title}</h4>
              <p className="text-xs text-gray-500 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-container pb-10">
        <h2 className="text-xl font-bold mb-4">Browse by Category</h2>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {categoryTiles.map((c) => (
            <button
              key={c}
              onClick={() => navigate(`/search?category=${encodeURIComponent(c)}`)}
              className="shrink-0 bg-white border rounded-xl px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {loading ? (
        <Loading label="Loading tasty options..." />
      ) : (
        <>
          <section className="page-container pb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Popular Restaurants</h2>
              <Link to="/restaurants" className="text-primary text-sm font-medium">View all</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {restaurants.map((r) => <RestaurantCard key={r._id} restaurant={r} />)}
            </div>
          </section>

          <section className="page-container pb-16">
            <h2 className="text-xl font-bold mb-4">Popular Dishes</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {popularFoods.map((f) => <FoodCard key={f._id} food={f} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Home;
