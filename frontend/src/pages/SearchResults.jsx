import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import * as foodService from "../services/foodService";
import * as restaurantService from "../services/restaurantService";
import FoodCard from "../components/FoodCard";
import RestaurantCard from "../components/RestaurantCard";
import Loading from "../components/Loading";

const SearchResults = () => {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [f, r] = await Promise.all([
          foodService.getFoods({ search: q, category }),
          restaurantService.getRestaurants({ search: q }),
        ]);
        setFoods(f);
        setRestaurants(r);
      } finally {
        setLoading(false);
      }
    })();
  }, [q, category]);

  if (loading) return <Loading />;

  return (
    <div className="page-container py-8">
      <h1 className="text-2xl font-bold mb-6">
        {category ? `Category: ${category}` : `Search results for "${q}"`}
      </h1>

      {restaurants.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-semibold mb-4">Restaurants</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {restaurants.map((r) => <RestaurantCard key={r._id} restaurant={r} />)}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold mb-4">Food Items</h2>
        {foods.length === 0 ? (
          <p className="text-gray-500">No food items found.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {foods.map((f) => <FoodCard key={f._id} food={f} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
