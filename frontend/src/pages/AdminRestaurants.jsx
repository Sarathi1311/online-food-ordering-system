import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import AdminLayout from "../components/AdminLayout";
import * as restaurantService from "../services/restaurantService";
import Loading from "../components/Loading";

const emptyForm = {
  name: "", description: "", image: "", address: "", cuisine: "", deliveryTime: "30-40 mins",
  deliveryFee: 40, minimumOrder: 100, openingHours: "10:00 AM - 11:00 PM", isOpen: true,
};

const AdminRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    try {
      const data = await restaurantService.getRestaurants();
      setRestaurants(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(emptyForm); setEditingId(null); setShowForm(true); };
  const openEdit = (r) => {
    setForm({ ...r, cuisine: (r.cuisine || []).join(", ") });
    setEditingId(r._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, cuisine: form.cuisine.split(",").map((c) => c.trim()).filter(Boolean) };
    try {
      if (editingId) {
        await restaurantService.updateRestaurant(editingId, payload);
        toast.success("Restaurant updated");
      } else {
        await restaurantService.createRestaurant(payload);
        toast.success("Restaurant created");
      }
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save restaurant");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this restaurant?")) return;
    try {
      await restaurantService.deleteRestaurant(id);
      toast.success("Restaurant deleted");
      load();
    } catch (err) {
      toast.error("Could not delete restaurant");
    }
  };

  const toggleStatus = async (r) => {
    try {
      await restaurantService.updateRestaurant(r._id, { isOpen: !r.isOpen });
      load();
    } catch (err) {
      toast.error("Could not update status");
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Restaurant Management</h1>
        <button onClick={openCreate} className="btn-primary">+ Add Restaurant</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 mb-6 grid grid-cols-2 gap-4">
          <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field col-span-2 sm:col-span-1" />
          <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="input-field col-span-2 sm:col-span-1" />
          <input required placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input-field col-span-2" />
          <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field col-span-2" />
          <input placeholder="Cuisine (comma separated)" value={form.cuisine} onChange={(e) => setForm({ ...form, cuisine: e.target.value })} className="input-field col-span-2 sm:col-span-1" />
          <input placeholder="Delivery Time" value={form.deliveryTime} onChange={(e) => setForm({ ...form, deliveryTime: e.target.value })} className="input-field col-span-2 sm:col-span-1" />
          <input type="number" placeholder="Delivery Fee" value={form.deliveryFee} onChange={(e) => setForm({ ...form, deliveryFee: Number(e.target.value) })} className="input-field" />
          <input type="number" placeholder="Minimum Order" value={form.minimumOrder} onChange={(e) => setForm({ ...form, minimumOrder: Number(e.target.value) })} className="input-field" />
          <input placeholder="Opening Hours" value={form.openingHours} onChange={(e) => setForm({ ...form, openingHours: e.target.value })} className="input-field col-span-2" />
          <div className="col-span-2 flex gap-3">
            <button type="submit" className="btn-primary">{editingId ? "Update" : "Create"}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-outline">Cancel</button>
          </div>
        </form>
      )}

      {loading ? <Loading /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {restaurants.map((r) => (
            <div key={r._id} className="card p-4">
              <img src={r.image} alt={r.name} className="h-32 w-full object-cover rounded-xl mb-3" />
              <h3 className="font-semibold">{r.name}</h3>
              <p className="text-xs text-gray-500 mb-2">{r.address}</p>
              <div className="flex gap-2 text-xs">
                <button onClick={() => openEdit(r)} className="px-3 py-1 rounded-lg border hover:border-primary hover:text-primary">Edit</button>
                <button onClick={() => toggleStatus(r)} className="px-3 py-1 rounded-lg border hover:border-primary hover:text-primary">
                  {r.isOpen ? "Close" : "Open"}
                </button>
                <button onClick={() => handleDelete(r._id)} className="px-3 py-1 rounded-lg border border-red-300 text-red-500 hover:bg-red-50">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminRestaurants;
