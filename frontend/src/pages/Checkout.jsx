import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import * as orderService from "../services/orderService";

const Checkout = () => {
  const { cart, refreshCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [address, setAddress] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    pincode: user?.address?.pincode || "",
  });

  if (!cart.items || cart.items.length === 0) {
    navigate("/cart");
    return null;
  }

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const order = await orderService.createOrder({ deliveryAddress: address, paymentMethod });
      await refreshCart();
      if (paymentMethod === "ONLINE") {
        navigate(`/payment/${order._id}`);
      } else {
        toast.success("Order placed successfully!");
        navigate(`/order-confirmation/${order._id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container py-8 grid md:grid-cols-3 gap-8">
      <form onSubmit={handlePlaceOrder} className="md:col-span-2 space-y-6">
        <div className="card p-5">
          <h2 className="font-semibold text-lg mb-4">Delivery Address</h2>
          <div className="grid grid-cols-2 gap-4">
            <input name="name" required value={address.name} onChange={handleChange} placeholder="Full Name" className="input-field col-span-2 sm:col-span-1" />
            <input name="phone" required value={address.phone} onChange={handleChange} placeholder="Phone" className="input-field col-span-2 sm:col-span-1" />
            <input name="address" required value={address.address} onChange={handleChange} placeholder="Address" className="input-field col-span-2" />
            <input name="city" required value={address.city} onChange={handleChange} placeholder="City" className="input-field" />
            <input name="state" required value={address.state} onChange={handleChange} placeholder="State" className="input-field" />
            <input name="pincode" required value={address.pincode} onChange={handleChange} placeholder="Pincode" className="input-field col-span-2 sm:col-span-1" />
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-lg mb-4">Payment Method</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-3 border rounded-xl p-3 cursor-pointer has-[:checked]:border-primary">
              <input type="radio" name="pm" checked={paymentMethod === "COD"} onChange={() => setPaymentMethod("COD")} />
              Cash on Delivery
            </label>
            <label className="flex items-center gap-3 border rounded-xl p-3 cursor-pointer has-[:checked]:border-primary">
              <input type="radio" name="pm" checked={paymentMethod === "ONLINE"} onChange={() => setPaymentMethod("ONLINE")} />
              Online Payment (Razorpay / Test Mode)
            </label>
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Placing order..." : "Confirm & Place Order"}
        </button>
      </form>

      <div className="card p-5 h-fit">
        <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
        <div className="space-y-2 max-h-64 overflow-y-auto mb-4">
          {cart.items.map((i) => (
            <div key={i._id} className="flex justify-between text-sm">
              <span>{i.name} x{i.quantity}</span>
              <span>₹{i.price * i.quantity}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2 text-sm text-gray-600 border-t pt-3">
          <div className="flex justify-between"><span>Subtotal</span><span>₹{cart.subtotal}</span></div>
          <div className="flex justify-between"><span>Delivery Fee</span><span>₹{cart.deliveryFee}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>₹{cart.tax}</span></div>
          <div className="flex justify-between text-green-600"><span>Discount</span><span>-₹{cart.discount}</span></div>
        </div>
        <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
          <span>Total</span><span>₹{cart.total}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
