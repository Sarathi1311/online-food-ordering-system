import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", confirmPassword: "",
    street: "", city: "", state: "", pincode: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        address: { street: form.street, city: form.city, state: form.state, pincode: form.pincode },
      });
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center page-container py-10">
      <div className="card w-full max-w-lg p-8">
        <h1 className="text-2xl font-bold text-center mb-1">Create your account</h1>
        <p className="text-center text-gray-500 text-sm mb-6">Join FoodHub and start ordering</p>

        {error && <div className="bg-red-50 text-red-600 text-sm rounded-lg p-3 mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-sm font-medium text-gray-700">Full Name</label>
              <input name="name" required value={form.name} onChange={handleChange} className="input-field mt-1" />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input name="email" type="email" required value={form.email} onChange={handleChange} className="input-field mt-1" />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="text-sm font-medium text-gray-700">Phone Number</label>
              <input name="phone" required value={form.phone} onChange={handleChange} className="input-field mt-1" />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <input name="password" type="password" required value={form.password} onChange={handleChange} className="input-field mt-1" />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="text-sm font-medium text-gray-700">Confirm Password</label>
              <input name="confirmPassword" type="password" required value={form.confirmPassword} onChange={handleChange} className="input-field mt-1" />
            </div>
            <div className="col-span-2">
              <label className="text-sm font-medium text-gray-700">Street Address</label>
              <input name="street" value={form.street} onChange={handleChange} className="input-field mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">City</label>
              <input name="city" value={form.city} onChange={handleChange} className="input-field mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">State</label>
              <input name="state" value={form.state} onChange={handleChange} className="input-field mt-1" />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="text-sm font-medium text-gray-700">Pincode</label>
              <input name="pincode" value={form.pincode} onChange={handleChange} className="input-field mt-1" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account? <Link to="/login" className="text-primary font-medium">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
