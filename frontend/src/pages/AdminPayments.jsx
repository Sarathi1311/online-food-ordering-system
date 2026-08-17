import React, { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout";
import * as adminService from "../services/adminService";
import Loading from "../components/Loading";

const AdminPayments = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await adminService.getRevenue();
        setData(res);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <AdminLayout><Loading /></AdminLayout>;

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Payment Management</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card p-5">
          <p className="text-2xl font-bold">₹{data.totalRevenue}</p>
          <p className="text-sm text-gray-500">Total Revenue</p>
        </div>
        <div className="card p-5">
          <p className="text-2xl font-bold">{data.totalTransactions}</p>
          <p className="text-sm text-gray-500">Successful Transactions</p>
        </div>
        <div className="card p-5">
          <p className="text-2xl font-bold text-red-500">{data.failedPayments}</p>
          <p className="text-sm text-gray-500">Failed Payments</p>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b bg-gray-50">
              <th className="p-3">Payment ID</th><th className="p-3">Order</th><th className="p-3">Amount</th>
              <th className="p-3">Method</th><th className="p-3">Status</th><th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {data.payments.map((p) => (
              <tr key={p._id} className="border-b last:border-0">
                <td className="p-3 font-mono text-xs">{p.paymentId}</td>
                <td className="p-3">{p.order?.orderId}</td>
                <td className="p-3">₹{p.amount}</td>
                <td className="p-3">{p.method}</td>
                <td className="p-3">{p.status}</td>
                <td className="p-3">{new Date(p.transactionDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {data.payments.length === 0 && <p className="text-center text-gray-500 py-8">No transactions yet.</p>}
      </div>
    </AdminLayout>
  );
};

export default AdminPayments;
