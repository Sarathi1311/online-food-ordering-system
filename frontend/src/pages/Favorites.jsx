import React, { useEffect, useState } from "react";
import * as authService from "../services/authService";
import FoodCard from "../components/FoodCard";
import Loading from "../components/Loading";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await authService.getFavorites();
        setFavorites(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="page-container py-8">
      <h1 className="text-2xl font-bold mb-6">My Favorites</h1>
      {favorites.length === 0 ? (
        <p className="text-gray-500 text-center py-16">No favorites yet. Tap the heart icon on food items you love!</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {favorites.map((f) => <FoodCard key={f._id} food={f} />)}
        </div>
      )}
    </div>
  );
};

export default Favorites;
