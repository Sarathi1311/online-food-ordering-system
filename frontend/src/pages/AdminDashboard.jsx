import React, { useEffect, useState } from "react";
import { FiUsers, FiHome, FiMenu as FiFood, FiShoppingBag, FiClock, FiCheckCircle, FiDollarSign } from "react-icons/fi";
import AdminLayout from "../components/AdminLayout";
import * as adminService from "../services/adminService";
import Loading from "../components/Loading";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await adminService.getDashboardStats();
        setStats(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const cards = stats && [
    { label: "Total Users", value: stats.totalUsers, icon: <FiUsers />, color: "bg-blue-50 text-blue-600" },
    { label: "Total Restaurants", value: stats.totalRestaurants, icon: <FiHome />, color: "bg-purple-50 text-purple-600" },
    { label: "Total Food Items", value: stats.totalFoodItems, icon: <FiFood />, color: "bg-pink-50 text-pink-600" },
    { label: "Total Orders", value: stats.totalOrders, icon: <FiShoppingBag />, color: "bg-orange-50 text-orange-600" },
    { label: "Pending Orders", value: stats.pendingOrders, icon: <FiClock />, color: "bg-yellow-50 text-yellow-600" },
    { label: "Completed Orders", value: stats.completedOrders, icon: <FiCheckCircle />, color: "bg-green-50 text-green-600" },
    { label: "Total Revenue", value: `₹${stats.totalRevenue}`, icon: <FiDollarSign />, color: "bg-emerald-50 text-emerald-600" },
  ];

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>
      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {cards.map((c) => (
              <div key={c.label} className="card p-5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${c.color}`}>{c.icon}</div>
                <p className="text-2xl font-bold">{c.value}</p>
                <p className="text-sm text-gray-500">{c.label}</p>
              </div>
            ))}
          </div>

          <div className="card p-5">
            <h2 className="font-semibold text-lg mb-4">Recent Orders</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2">Order ID</th>
                  <th className="pb-2">Customer</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((o) => (
                  <tr key={o._id} className="border-b last:border-0">
                    <td className="py-2 font-medium">{o.orderId}</td>
                    <td className="py-2">{o.user?.name}</td>
                    <td className="py-2">{o.orderStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </AdminLayout>
  );
};

export default AdminDashboard;
