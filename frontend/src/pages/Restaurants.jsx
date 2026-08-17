import React, { useEffect, useState } from "react";
import * as restaurantService from "../services/restaurantService";
import RestaurantCard from "../components/RestaurantCard";
import Loading from "../components/Loading";

const cuisines = ["Indian", "Pizza", "Burger", "Biryani", "Chinese"];

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await restaurantService.getRestaurants({ search, cuisine, sort });
        setRestaurants(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [search, cuisine, sort]);

  return (
    <div className="page-container py-8">
      <h1 className="text-2xl font-bold mb-6">All Restaurants</h1>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search restaurants..."
          className="input-field max-w-xs"
        />
        <select value={cuisine} onChange={(e) => setCuisine(e.target.value)} className="input-field max-w-[180px]">
          <option value="">All Cuisines</option>
          {cuisines.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-field max-w-[180px]">
          <option value="">Sort By</option>
          <option value="rating">Rating</option>
          <option value="deliveryFee">Delivery Fee</option>
        </select>
      </div>

      {loading ? (
        <Loading />
      ) : restaurants.length === 0 ? (
        <p className="text-gray-500 text-center py-16">No restaurants found matching your criteria.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {restaurants.map((r) => <RestaurantCard key={r._id} restaurant={r} />)}
        </div>
      )}
    </div>
  );
};

export default Restaurants;
