import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FiStar, FiHeart, FiPlus, FiMinus } from "react-icons/fi";
import { toast } from "react-toastify";
import * as foodService from "../services/foodService";
import * as authService from "../services/authService";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";

const FoodDetails = () => {
  const { id } = useParams();
  const [food, setFood] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await foodService.getFoodById(id);
        setFood(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleAdd = () => {
    if (!isAuthenticated) {
      toast.info("Please login to add items to your cart");
      navigate("/login");
      return;
    }
    addItem(food._id, qty);
  };

  const handleFavorite = async () => {
    if (!isAuthenticated) {
      toast.info("Please login to save favorites");
      navigate("/login");
      return;
    }
    try {
      await authService.addFavorite(food._id);
      toast.success("Added to favorites");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add favorite");
    }
  };

  if (loading) return <Loading />;
  if (!food) return <p className="text-center py-16 text-gray-500">Food item not found.</p>;

  return (
    <div className="page-container py-8 grid md:grid-cols-2 gap-8">
      <img src={food.image} alt={food.name} className="w-full h-80 object-cover rounded-2xl" />
      <div>
        <Link to={`/restaurants/${food.restaurant?._id}`} className="text-sm text-primary font-medium">
          {food.restaurant?.name}
        </Link>
        <h1 className="text-3xl font-bold mt-1">{food.name}</h1>
        <p className="text-gray-500 mt-2">{food.description}</p>
        <p className="flex items-center gap-1 text-sm text-gray-600 mt-3">
          <FiStar className="text-yellow-500 fill-yellow-500" /> {food.rating} rating · {food.isVeg ? "Vegetarian" : "Non-Vegetarian"}
        </p>
        <p className="text-3xl font-bold text-gray-900 mt-4">₹{food.price}</p>

        {!food.isAvailable ? (
          <p className="text-red-600 font-medium mt-4">This item is currently unavailable.</p>
        ) : (
          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center gap-3 border rounded-full px-3 py-2">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}><FiMinus /></button>
              <span className="w-6 text-center font-medium">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}><FiPlus /></button>
            </div>
            <button onClick={handleAdd} className="btn-primary flex-1">Add to Cart — ₹{food.price * qty}</button>
            <button onClick={handleFavorite} className="btn-outline p-3"><FiHeart /></button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDetails;
