import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const AdminLogin = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(form);
      if (data.role !== "admin") {
        setError("This account does not have admin access");
        return;
      }
      toast.success("Welcome, Admin!");
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center page-container">
      <div className="card w-full max-w-md p-8 border-t-4 border-t-secondary">
        <h1 className="text-2xl font-bold text-center mb-1">Admin Login</h1>
        <p className="text-center text-gray-500 text-sm mb-6">FoodHub Management Console</p>

        {error && <div className="bg-red-50 text-red-600 text-sm rounded-lg p-3 mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email" required placeholder="Admin Email"
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="input-field"
          />
          <input
            type="password" required placeholder="Password"
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="input-field"
          />
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Logging in..." : "Login to Dashboard"}
          </button>
        </form>
        <p className="text-center text-xs text-gray-400 mt-4">Test credentials: admin@foodhub.com / Admin@123</p>
      </div>
    </div>
  );
};

export default AdminLogin;
