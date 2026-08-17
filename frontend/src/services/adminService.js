import api from "./api";

export const getDashboardStats = () => api.get("/admin/dashboard").then((r) => r.data);
export const getAdminUsers = (search) => api.get("/admin/users", { params: { search } }).then((r) => r.data);
export const toggleBlockUser = (id) => api.put(`/admin/users/${id}/block`).then((r) => r.data);
export const deleteAdminUser = (id) => api.delete(`/admin/users/${id}`).then((r) => r.data);
export const getAdminOrders = (params) => api.get("/admin/orders", { params }).then((r) => r.data);
export const getRevenue = () => api.get("/admin/revenue").then((r) => r.data);
