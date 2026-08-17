import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import AdminLayout from "../components/AdminLayout";
import * as adminService from "../services/adminService";
import * as orderService from "../services/orderService";
import Loading from "../components/Loading";

const statuses = ["Order Placed", "Order Confirmed", "Food Preparing", "Out for Delivery", "Delivered", "Cancelled", "Rejected"];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminService.getAdminOrders({ status, search });
      setOrders(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [status, search]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await orderService.updateOrderStatus(id, newStatus);
      toast.success("Order status updated");
      load();
    } catch (err) {
      toast.error("Could not update order");
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-bold">Order Management</h1>
        <div className="flex gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by Order ID" className="input-field" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-field">
            <option value="">All Statuses</option>
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {loading ? <Loading /> : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b bg-gray-50">
                <th className="p-3">Order ID</th><th className="p-3">Customer</th><th className="p-3">Restaurant</th>
                <th className="p-3">Total</th><th className="p-3">Payment</th><th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className="border-b last:border-0">
                  <td className="p-3 font-medium">{o.orderId}</td>
                  <td className="p-3">{o.user?.name}</td>
                  <td className="p-3">{o.restaurant?.name}</td>
                  <td className="p-3">₹{o.totalAmount}</td>
                  <td className="p-3">{o.paymentStatus}</td>
                  <td className="p-3">
                    <select
                      value={o.orderStatus}
                      onChange={(e) => handleStatusChange(o._id, e.target.value)}
                      className="input-field py-1 text-xs"
                    >
                      {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 && <p className="text-center text-gray-500 py-8">No orders found.</p>}
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminOrders;
