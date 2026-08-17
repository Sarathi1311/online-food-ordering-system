import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import AdminLayout from "../components/AdminLayout";
import * as adminService from "../services/adminService";
import Loading from "../components/Loading";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminService.getAdminUsers(search);
      setUsers(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [search]);

  const handleBlock = async (id) => {
    try {
      await adminService.toggleBlockUser(id);
      toast.success("User status updated");
      load();
    } catch (err) {
      toast.error("Could not update user");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user permanently?")) return;
    try {
      await adminService.deleteAdminUser(id);
      toast.success("User deleted");
      load();
    } catch (err) {
      toast.error("Could not delete user");
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">User Management</h1>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="input-field max-w-xs" />
      </div>

      {loading ? <Loading /> : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b bg-gray-50">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b last:border-0">
                  <td className="p-3 font-medium">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.phone}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${u.isBlocked ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                      {u.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </td>
                  <td className="p-3 flex gap-2">
                    <button onClick={() => handleBlock(u._id)} className="text-xs px-3 py-1 rounded-lg border hover:border-primary hover:text-primary">
                      {u.isBlocked ? "Unblock" : "Block"}
                    </button>
                    <button onClick={() => handleDelete(u._id)} className="text-xs px-3 py-1 rounded-lg border border-red-300 text-red-500 hover:bg-red-50">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && <p className="text-center text-gray-500 py-8">No users found.</p>}
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminUsers;
