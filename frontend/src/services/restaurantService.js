import api from "./api";

export const getRestaurants = (params = {}) => api.get("/restaurants", { params }).then((r) => r.data);
export const getRestaurantById = (id) => api.get(`/restaurants/${id}`).then((r) => r.data);
export const createRestaurant = (data) => api.post("/restaurants", data).then((r) => r.data);
export const updateRestaurant = (id, data) => api.put(`/restaurants/${id}`, data).then((r) => r.data);
export const deleteRestaurant = (id) => api.delete(`/restaurants/${id}`).then((r) => r.data);
