import api from "./api";

export const createOrder = (data) => api.post("/orders", data).then((r) => r.data);
export const getOrders = () => api.get("/orders").then((r) => r.data);
export const getOrderById = (id) => api.get(`/orders/${id}`).then((r) => r.data);
export const updateOrderStatus = (id, orderStatus) =>
  api.put(`/orders/${id}/status`, { orderStatus }).then((r) => r.data);
export const cancelOrder = (id) => api.delete(`/orders/${id}`).then((r) => r.data);
