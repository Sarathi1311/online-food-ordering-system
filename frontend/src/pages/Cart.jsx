import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import Loading from "../components/Loading";

const Cart = () => {
  const { cart, loading, clear } = useCart();
  const navigate = useNavigate();

  if (loading) return <Loading />;

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="page-container py-20 text-center">
        <FiShoppingCart size={48} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-700">Your cart is empty</h2>
        <p className="text-gray-500 mt-2">Browse restaurants and add some delicious food!</p>
        <Link to="/restaurants" className="btn-primary inline-block mt-6">Browse Restaurants</Link>
      </div>
    );
  }

  return (
    <div className="page-container py-8 grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Your Cart</h1>
          <button onClick={clear} className="text-sm text-red-500 hover:underline">Clear Cart</button>
        </div>
        <div className="card p-4">
          {cart.items.map((item) => <CartItem key={item._id} item={item} />)}
        </div>
      </div>

      <div className="card p-5 h-fit">
        <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex justify-between"><span>Subtotal</span><span>₹{cart.subtotal}</span></div>
          <div className="flex justify-between"><span>Delivery Fee</span><span>₹{cart.deliveryFee}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>₹{cart.tax}</span></div>
          <div className="flex justify-between text-green-600"><span>Discount</span><span>-₹{cart.discount}</span></div>
        </div>
        <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
          <span>Total</span><span>₹{cart.total}</span>
        </div>
        <button onClick={() => navigate("/checkout")} className="btn-primary w-full mt-6">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
