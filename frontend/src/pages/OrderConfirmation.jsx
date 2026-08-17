import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import * as orderService from "../services/orderService";
import Loading from "../components/Loading";

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await orderService.getOrderById(orderId);
        setOrder(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [orderId]);

  if (loading) return <Loading />;
  if (!order) return <p className="text-center py-16 text-gray-500">Order not found.</p>;

  return (
    <div className="page-container py-16 flex justify-center">
      <div className="card max-w-lg w-full p-8 text-center">
        <FiCheckCircle size={56} className="mx-auto text-green-500 mb-4" />
        <h1 className="text-2xl font-bold mb-1">Order Placed Successfully!</h1>
        <p className="text-gray-500 mb-6">Your order has been confirmed and is being processed.</p>

        <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 mb-6">
          <div className="flex justify-between text-sm"><span className="text-gray-500">Order ID</span><span className="font-semibold">{order.orderId}</span></div>
          <div className="flex justify-between text-sm"><span className="text-gray-500">Total Amount</span><span className="font-semibold">₹{order.totalAmount}</span></div>
          <div className="flex justify-between text-sm"><span className="text-gray-500">Payment Method</span><span className="font-semibold">{order.paymentMethod}</span></div>
          <div className="flex justify-between text-sm"><span className="text-gray-500">Estimated Delivery</span><span className="font-semibold">{order.estimatedDeliveryTime}</span></div>
        </div>

        <div className="flex gap-3">
          <Link to={`/orders/${order._id}/track`} className="btn-primary flex-1">Track Order</Link>
          <Link to="/restaurants" className="btn-outline flex-1">Order More</Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
