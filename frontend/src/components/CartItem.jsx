import React from "react";
import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { updateItem, removeItem } = useCart();

  return (
    <div className="flex items-center gap-4 py-4 border-b last:border-0">
      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
      <div className="flex-1">
        <h4 className="font-medium text-gray-900">{item.name}</h4>
        <p className="text-sm text-gray-500">₹{item.price} each</p>
      </div>
      <div className="flex items-center gap-2 border rounded-full px-2 py-1">
        <button onClick={() => updateItem(item._id, item.quantity - 1)} className="text-gray-600 hover:text-primary">
          <FiMinus size={14} />
        </button>
        <span className="w-5 text-center text-sm font-medium">{item.quantity}</span>
        <button onClick={() => updateItem(item._id, item.quantity + 1)} className="text-gray-600 hover:text-primary">
          <FiPlus size={14} />
        </button>
      </div>
      <span className="w-16 text-right font-semibold">₹{item.price * item.quantity}</span>
      <button onClick={() => removeItem(item._id)} className="text-red-500 hover:text-red-700">
        <FiTrash2 size={18} />
      </button>
    </div>
  );
};

export default CartItem;
