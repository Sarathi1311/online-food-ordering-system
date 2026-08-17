import React from "react";
import { Link } from "react-router-dom";

const statusColors = {
  "Order Placed": "bg-blue-100 text-blue-700",
  "Order Confirmed": "bg-indigo-100 text-indigo-700",
  "Food Preparing": "bg-yellow-100 text-yellow-700",
  "Out for Delivery": "bg-orange-100 text-orange-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
  Rejected: "bg-red-100 text-red-700",
};

const OrderCard = ({ order }) => (
  <Link to={`/orders/${order._id}`} className="card p-4 flex items-center justify-between block">
    <div>
      <p className="font-semibold text-gray-900">{order.orderId}</p>
      <p className="text-sm text-gray-500">
        {order.restaurant?.name} · {order.items.length} item(s)
      </p>
      <p className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
    </div>
    <div className="text-right">
      <p className="font-semibold text-gray-900">₹{order.totalAmount}</p>
      <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[order.orderStatus] || "bg-gray-100 text-gray-700"}`}>
        {order.orderStatus}
      </span>
    </div>
  </Link>
);

export default OrderCard;
