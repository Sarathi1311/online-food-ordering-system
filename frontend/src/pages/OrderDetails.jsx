import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import * as orderService from "../services/orderService";
import Loading from "../components/Loading";

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await orderService.getOrderById(id);
      setOrder(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [id]);

  const handleCancel = async () => {
    try {
      await orderService.cancelOrder(id);
      toast.success("Order cancelled");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel order");
    }
  };

  if (loading) return <Loading />;
  if (!order) return <p className="text-center py-16 text-gray-500">Order not found.</p>;

  const cancellable = !["Delivered", "Cancelled", "Rejected"].includes(order.orderStatus);

  return (
    <div className="page-container py-8 max-w-2xl mx-auto">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">Order {order.orderId}</h1>
          <span className="text-sm px-3 py-1 rounded-full bg-gray-100 font-medium">{order.orderStatus}</span>
        </div>
        <p className="text-sm text-gray-500 mb-4">{order.restaurant?.name} · {new Date(order.createdAt).toLocaleString()}</p>

        <div className="border-t border-b py-4 my-4 space-y-2">
          {order.items.map((i, idx) => (
            <div key={idx} className="flex justify-between text-sm">
              <span>{i.name} x{i.quantity}</span>
              <span>₹{i.price * i.quantity}</span>
            </div>
          ))}
        </div>

        <div className="space-y-1 text-sm text-gray-600">
          <div className="flex justify-between"><span>Subtotal</span><span>₹{order.subtotal}</span></div>
          <div className="flex justify-between"><span>Delivery Fee</span><span>₹{order.deliveryFee}</span></div>
          <div className="flex justify-between"><span>Tax</span><span>₹{order.tax}</span></div>
          <div className="flex justify-between text-green-600"><span>Discount</span><span>-₹{order.discount}</span></div>
          <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span>₹{order.totalAmount}</span></div>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          <p className="font-medium text-gray-800 mb-1">Delivery Address</p>
          <p>{order.deliveryAddress?.name}, {order.deliveryAddress?.phone}</p>
          <p>{order.deliveryAddress?.address}, {order.deliveryAddress?.city}, {order.deliveryAddress?.state} - {order.deliveryAddress?.pincode}</p>
        </div>

        <div className="flex gap-3 mt-6">
          <Link to={`/orders/${order._id}/track`} className="btn-primary flex-1 text-center">Track Order</Link>
          {cancellable && (
            <button onClick={handleCancel} className="btn-outline flex-1 text-red-500 border-red-300">Cancel Order</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
