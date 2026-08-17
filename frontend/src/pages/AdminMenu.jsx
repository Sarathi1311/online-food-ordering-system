import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import AdminLayout from "../components/AdminLayout";
import * as foodService from "../services/foodService";
import * as restaurantService from "../services/restaurantService";
import Loading from "../components/Loading";

const categories = ["Pizza", "Burger", "Biryani", "Indian", "Chinese", "Desserts", "Beverages", "Snacks"];
const emptyForm = { name: "", description: "", price: "", image: "", category: "Pizza", restaurant: "", isVeg: true, isAvailable: true };

const AdminMenu = () => {
  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    try {
      const [f, r] = await Promise.all([foodService.getFoods(), restaurantService.getRestaurants()]);
      setFoods(f);
      setRestaurants(r);
      if (!form.restaurant && r.length) setForm((prev) => ({ ...prev, restaurant: r[0]._id }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm({ ...emptyForm, restaurant: restaurants[0]?._id || "" }); setEditingId(null); setShowForm(true); };
  const openEdit = (f) => { setForm({ ...f, restaurant: f.restaurant?._id || f.restaurant }); setEditingId(f._id); setShowForm(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: Number(form.price) };
      if (editingId) {
        await foodService.updateFood(editingId, payload);
        toast.success("Food item updated");
      } else {
        await foodService.createFood(payload);
        toast.success("Food item created");
      }
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save food item");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this food item?")) return;
    try {
      await foodService.deleteFood(id);
      toast.success("Food item deleted");
      load();
    } catch (err) {
      toast.error("Could not delete item");
    }
  };

  const toggleAvailability = async (f) => {
    try {
      await foodService.updateFood(f._id, { isAvailable: !f.isAvailable });
      load();
    } catch (err) {
      toast.error("Could not update availability");
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Menu Management</h1>
        <button onClick={openCreate} className="btn-primary">+ Add Food Item</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 mb-6 grid grid-cols-2 gap-4">
          <input required placeholder="Food Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field col-span-2 sm:col-span-1" />
          <input required type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field col-span-2 sm:col-span-1" />
          <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="input-field col-span-2" />
          <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field col-span-2" />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select required value={form.restaurant} onChange={(e) => setForm({ ...form, restaurant: e.target.value })} className="input-field">
            <option value="">Select Restaurant</option>
            {restaurants.map((r) => <option key={r._id} value={r._id}>{r.name}</option>)}
          </select>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isVeg} onChange={(e) => setForm({ ...form, isVeg: e.target.checked })} /> Vegetarian
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })} /> Available
          </label>
          <div className="col-span-2 flex gap-3">
            <button type="submit" className="btn-primary">{editingId ? "Update" : "Create"}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-outline">Cancel</button>
          </div>
        </form>
      )}

      {loading ? <Loading /> : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b bg-gray-50">
                <th className="p-3">Name</th><th className="p-3">Category</th><th className="p-3">Price</th>
                <th className="p-3">Restaurant</th><th className="p-3">Status</th><th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {foods.map((f) => (
                <tr key={f._id} className="border-b last:border-0">
                  <td className="p-3 font-medium">{f.name}</td>
                  <td className="p-3">{f.category}</td>
                  <td className="p-3">₹{f.price}</td>
                  <td className="p-3">{f.restaurant?.name}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${f.isAvailable ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {f.isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="p-3 flex gap-2">
                    <button onClick={() => openEdit(f)} className="text-xs px-3 py-1 rounded-lg border hover:border-primary hover:text-primary">Edit</button>
                    <button onClick={() => toggleAvailability(f)} className="text-xs px-3 py-1 rounded-lg border hover:border-primary hover:text-primary">Toggle</button>
                    <button onClick={() => handleDelete(f._id)} className="text-xs px-3 py-1 rounded-lg border border-red-300 text-red-500 hover:bg-red-50">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminMenu;
