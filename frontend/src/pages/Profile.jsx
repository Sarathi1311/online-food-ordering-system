import React, { useState } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import * as authService from "../services/authService";

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    pincode: user?.address?.pincode || "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await authService.updateProfile({
        name: form.name,
        phone: form.phone,
        address: { street: form.street, city: form.city, state: form.state, pincode: form.pincode },
      });
      updateUser(updated);
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container py-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>
      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-700">Full Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="input-field mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input value={user?.email} disabled className="input-field mt-1 bg-gray-100 text-gray-500" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} className="input-field mt-1" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <input name="street" value={form.street} onChange={handleChange} placeholder="Street" className="input-field col-span-2" />
          <input name="city" value={form.city} onChange={handleChange} placeholder="City" className="input-field" />
          <input name="state" value={form.state} onChange={handleChange} placeholder="State" className="input-field" />
          <input name="pincode" value={form.pincode} onChange={handleChange} placeholder="Pincode" className="input-field col-span-2" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
