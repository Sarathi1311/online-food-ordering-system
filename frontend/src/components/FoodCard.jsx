import React from "react";
import { Link } from "react-router-dom";
import { FiPlus, FiStar } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const FoodCard = ({ food }) => {
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAdd = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info("Please login to add items to your cart");
      navigate("/login");
      return;
    }
    if (!food.isAvailable) {
      toast.error("This item is currently unavailable");
      return;
    }
    addItem(food._id, 1);
  };

  return (
    <Link to={`/foods/${food._id}`} className="card overflow-hidden block">
      <div className="relative h-36 w-full overflow-hidden">
        <img src={food.image} alt={food.name} className="w-full h-full object-cover" />
        <span
          className={`absolute top-2 left-2 w-4 h-4 border-2 flex items-center justify-center rounded-sm bg-white ${
            food.isVeg ? "border-green-600" : "border-red-600"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${food.isVeg ? "bg-green-600" : "bg-red-600"}`} />
        </span>
        {!food.isAvailable && (
          <span className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm font-semibold">
            Unavailable
          </span>
        )}
      </div>
      <div className="p-3">
        <h4 className="font-medium text-gray-900 truncate">{food.name}</h4>
        <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
          <FiStar className="text-yellow-500 fill-yellow-500" size={12} /> {food.rating}
        </p>
        <div className="flex items-center justify-between mt-2">
          <span className="font-semibold text-gray-900">₹{food.price}</span>
          <button
            onClick={handleAdd}
            disabled={!food.isAvailable}
            className="bg-primary hover:bg-primaryDark text-white rounded-full p-1.5 disabled:opacity-40"
          >
            <FiPlus size={16} />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default FoodCard;
