import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiPackage, FiClock, FiCheckCircle } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import * as orderService from "../services/orderService";
import OrderCard from "../components/OrderCard";
import Loading from "../components/Loading";

const UserDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await orderService.getOrders();
        setOrders(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loading />;

  const activeOrders = orders.filter((o) => !["Delivered", "Cancelled", "Rejected"].includes(o.orderStatus));
  const completedOrders = orders.filter((o) => o.orderStatus === "Delivered");

  const stats = [
    { label: "Total Orders", value: orders.length, icon: <FiPackage />, color: "bg-blue-50 text-blue-600" },
    { label: "Active Orders", value: activeOrders.length, icon: <FiClock />, color: "bg-yellow-50 text-yellow-600" },
    { label: "Completed", value: completedOrders.length, icon: <FiCheckCircle />, color: "bg-green-50 text-green-600" },
  ];

  return (
    <div className="page-container py-8">
      <h1 className="text-2xl font-bold mb-1">Welcome back, {user?.name?.split(" ")[0]}!</h1>
      <p className="text-gray-500 mb-6">Here's what's happening with your orders.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="card p-5 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${s.color}`}>{s.icon}</div>
            <div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <Link to="/profile" className="btn-outline">My Profile</Link>
        <Link to="/orders" className="btn-outline">All Orders</Link>
        <Link to="/favorites" className="btn-outline">Favorites</Link>
        <Link to="/cart" className="btn-outline">My Cart</Link>
      </div>

      <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
      {orders.length === 0 ? (
        <p className="text-gray-500">No orders placed yet.</p>
      ) : (
        <div className="space-y-3">
          {orders.slice(0, 5).map((o) => <OrderCard key={o._id} order={o} />)}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
